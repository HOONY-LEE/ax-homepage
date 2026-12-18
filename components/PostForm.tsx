"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { savePostAction } from "@/lib/actions";
import FileUploader, { UFile } from "./FileUploader";
import SubmitButton from "./SubmitButton";

type Props = {
  board: { key: string; label: string; layout: string; categories?: string[] };
  backHref: string;
  post?: {
    id: number;
    category: string;
    title: string;
    body: string;
    meta: { reference?: string; keywords?: string; abstract?: string };
    thumbnail_url: string;
    attachments: UFile[];
  };
};

export default function PostForm({ board, backHref, post }: Props) {
  const [state, action] = useActionState(savePostAction, null);
  const [busy, setBusy] = useState(false);
  const grouped = board.layout === "grouped";
  const pubs = board.key === "publications";
  const needsThumb = board.layout === "gallery" || board.layout === "thumb";

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="board" value={board.key} />
      {post && <input type="hidden" name="id" value={post.id} />}

      {board.categories && (
        <div>
          <label className="field-label req" htmlFor="category">구분</label>
          <select id="category" name="category" defaultValue={post?.category || board.categories[0]} className="input md:max-w-[320px]">
            {board.categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="field-label req" htmlFor="title">{grouped ? "발표 내용 (인용 형식)" : "제목"}</label>
        {grouped ? (
          <textarea id="title" name="title" rows={4} required defaultValue={post?.title} className="input" placeholder='예) Yoo, Jaewon and Gary L. Frankwick (2010), "논문 제목," 학술대회명, 228-229.' />
        ) : (
          <input id="title" name="title" required maxLength={300} defaultValue={post?.title} className="input" placeholder={pubs ? "예) [2022 유통연구] 논문 제목" : ""} />
        )}
      </div>

      {pubs && (
        <>
          <div>
            <label className="field-label" htmlFor="reference">Article reference</label>
            <textarea id="reference" name="reference" rows={3} defaultValue={post?.meta.reference} className="input" />
          </div>
          <div>
            <label className="field-label" htmlFor="keywords">Keywords</label>
            <input id="keywords" name="keywords" defaultValue={post?.meta.keywords} className="input" />
          </div>
          <div>
            <label className="field-label" htmlFor="abstract">Abstract</label>
            <textarea id="abstract" name="abstract" rows={10} defaultValue={post?.meta.abstract} className="input" />
          </div>
        </>
      )}

      {!grouped && !pubs && (
        <div>
          <label className="field-label" htmlFor="body">내용</label>
          <textarea id="body" name="body" rows={14} defaultValue={post?.body} className="input" />
        </div>
      )}

      {needsThumb && (
        <div>
          <span className={`field-label ${board.layout === "gallery" ? "req" : ""}`}>{board.layout === "gallery" ? "갤러리 이미지" : "썸네일 이미지"}</span>
          <FileUploader
            name="thumbnail_url"
            kind="post"
            single
            imagesOnly
            maxMB={10}
            label="이미지 올리기"
            initial={post?.thumbnail_url ? [{ name: "현재 이미지", url: post.thumbnail_url }] : []}
            onBusy={setBusy}
          />
        </div>
      )}

      {!grouped && (
        <div>
          <span className="field-label">첨부파일</span>
          <FileUploader name="attachments" kind="post" initial={post?.attachments ?? []} onBusy={setBusy} />
        </div>
      )}

      {state?.error && <p className="rounded bg-[#fdf1f0] px-4 py-3 text-[14.5px] text-[#b42318]" role="alert">{state.error}</p>}

      <div className="flex justify-center gap-2 border-t border-line pt-7">
        <Link href={backHref} className="btn btn-line">취소</Link>
        <SubmitButton disabled={busy}>{post ? "수정하기" : "등록하기"}</SubmitButton>
      </div>
    </form>
  );
}
