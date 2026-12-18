"use client";

import { upload } from "@vercel/blob/client";
import { useRef, useState } from "react";

export type UFile = { name: string; url: string };

/**
 * Vercel Blob 으로 브라우저에서 직접 업로드한다.
 * 업로드된 파일 목록은 hidden input(name)에 JSON 으로 담긴다. single 이면 URL 문자열만 담는다.
 */
export default function FileUploader({
  name,
  kind,
  initial = [],
  single,
  imagesOnly,
  max = 5,
  maxMB = 20,
  label = "파일 올리기",
  onBusy,
}: {
  name: string;
  kind: "post" | "inquiry" | "member";
  initial?: UFile[];
  single?: boolean;
  imagesOnly?: boolean;
  max?: number;
  maxMB?: number;
  label?: string;
  onBusy?: (busy: boolean) => void;
}) {
  const [files, setFiles] = useState<UFile[]>(initial);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const limit = single ? 1 : max;

  async function onPick(list: FileList | null) {
    if (!list?.length) return;
    setError("");
    const picked = Array.from(list).slice(0, single ? 1 : limit - files.length);
    for (const f of picked) {
      if (f.size > maxMB * 1024 * 1024) {
        setError(`파일 용량은 ${maxMB}MB 이하만 가능합니다. (${f.name})`);
        return;
      }
    }
    setBusy(true);
    onBusy?.(true);
    try {
      const done: UFile[] = [];
      for (const f of picked) {
        const safe = f.name.replace(/[^\w.\-가-힣]+/g, "_").slice(-80);
        const blob = await upload(`${kind}/${safe}`, f, {
          access: "public",
          handleUploadUrl: "/api/upload",
          clientPayload: kind,
          onUploadProgress: (e) => setProgress(Math.round(e.percentage)),
        });
        done.push({ name: f.name, url: blob.url });
      }
      setFiles((prev) => (single ? done : [...prev, ...done]));
    } catch (e) {
      console.error(e);
      setError("업로드에 실패했습니다. 파일 형식·용량을 확인하거나 잠시 후 다시 시도해 주세요.");
    } finally {
      setBusy(false);
      onBusy?.(false);
      setProgress(0);
      if (ref.current) ref.current.value = "";
    }
  }

  const isImg = (u: string) => /\.(png|jpe?g|gif|webp|avif)(\?|$)/i.test(u);

  return (
    <div>
      <input type="hidden" name={name} value={single ? files[0]?.url ?? "" : JSON.stringify(files)} />
      <input
        ref={ref}
        type="file"
        className="sr-only"
        id={`up-${name}`}
        multiple={!single}
        accept={imagesOnly ? "image/png,image/jpeg,image/gif,image/webp" : undefined}
        onChange={(e) => onPick(e.target.files)}
        disabled={busy}
      />
      {(single || files.length < limit) && (
        <label htmlFor={`up-${name}`} className={`btn btn-line btn-sm cursor-pointer ${busy ? "pointer-events-none opacity-60" : ""}`}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M7 10V2M4 5l3-3 3 3M2 12h10" /></svg>
          {busy ? `업로드 중… ${progress}%` : single && files.length ? "파일 변경" : label}
        </label>
      )}
      <span className="ml-3 text-[13px] font-light text-[#8a8f96]">
        {imagesOnly ? "이미지" : "파일"} {single ? "1개" : `최대 ${limit}개`}, 개당 {maxMB}MB 이하
      </span>
      {error && <p className="mt-2 text-[14px] text-[#c0362c]" role="alert">{error}</p>}
      {files.length > 0 && (
        <ul className="mt-3 space-y-2">
          {files.map((f) => (
            <li key={f.url} className="flex items-center gap-3 rounded-[4px] bg-pale px-3 py-2 text-[14px]">
              {isImg(f.url) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.url} alt="" className="h-12 w-16 shrink-0 rounded-[3px] object-cover" />
              )}
              <a href={f.url} target="_blank" rel="noreferrer" className="min-w-0 flex-1 truncate text-navy hover:underline">
                {f.name}
              </a>
              <button
                type="button"
                className="shrink-0 px-1 text-[13px] text-[#999] hover:text-[#c0362c]"
                onClick={() => setFiles((prev) => prev.filter((x) => x.url !== f.url))}
                aria-label={`${f.name} 삭제`}
              >
                삭제
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
