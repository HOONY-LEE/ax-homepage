"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { saveMemberAction } from "@/lib/actions";
import FileUploader from "./FileUploader";
import SubmitButton from "./SubmitButton";

type Dated = { date: string; text: string };
type M = {
  id: number; slug: string; kind: string; name_ko: string; name_en: string; position: string; division: string;
  summary: string; email: string; photo_url: string; sort: number;
  career: Dated[]; education: Dated[]; awards: Dated[]; interests: string[]; papers: string[]; papers_kr?: string[]; conferences: string[];
};

const dated = (a?: Dated[]) => (a ?? []).map((d) => (d.date ? `${d.date} | ${d.text}` : d.text)).join("\n");

export default function MemberForm({ member, divisions, positions }: { member?: M; divisions: string[]; positions: string[] }) {
  const [state, action] = useActionState(saveMemberAction, null);
  const [busy, setBusy] = useState(false);
  const m = member;
  const prof = m?.kind === "professor";
  const ta = (name: string, label: string, value: string, hint?: string, rows = 5) => (
    <div>
      <label className="field-label" htmlFor={name}>{label}</label>
      <textarea id={name} name={name} rows={rows} defaultValue={value} className="input" />
      {hint && <p className="mt-1 text-[13px] font-light text-[#8a8f96]">{hint}</p>}
    </div>
  );
  return (
    <form action={action} className="space-y-5">
      {m && <input type="hidden" name="id" value={m.id} />}
      <div className="grid gap-5 md:grid-cols-2">
        <div><label className="field-label req" htmlFor="name_ko">이름</label><input id="name_ko" name="name_ko" required defaultValue={m?.name_ko} className="input" /></div>
        <div><label className="field-label" htmlFor="name_en">영문 이름</label><input id="name_en" name="name_en" defaultValue={m?.name_en} className="input" placeholder="Ho-Young Lee" /></div>
        {!prof && (
          <>
            <div>
              <label className="field-label" htmlFor="position">직함</label>
              <select id="position" name="position" defaultValue={m?.position || "연구원"} className="input">
                {m?.position && !positions.includes(m.position) && <option>{m.position}</option>}
                {positions.map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="division">분과</label>
              <select id="division" name="division" defaultValue={m?.division ?? ""} className="input">
                <option value="">미설정</option>
                {divisions.map((d) => <option key={d}>{d}</option>)}
              </select>
            </div>
          </>
        )}
        <div><label className="field-label" htmlFor="summary">학위·소속 (목록 카드에 표시)</label><input id="summary" name="summary" defaultValue={m?.summary} className="input" placeholder="숭실대학교 경영학 박사" /></div>
        <div><label className="field-label" htmlFor="email">이메일</label><input id="email" name="email" type="email" defaultValue={m?.email} className="input" /></div>
        <div><label className="field-label" htmlFor="slug">주소(영문 slug)</label><input id="slug" name="slug" defaultValue={m?.slug} className="input" placeholder="hoyounglee" pattern="[a-zA-Z0-9\-]*" /></div>
        <div><label className="field-label" htmlFor="sort">정렬 순서 (작을수록 먼저)</label><input id="sort" name="sort" type="number" defaultValue={m?.sort ?? 100} className="input" /></div>
      </div>
      <div>
        <span className="field-label">프로필 사진</span>
        <FileUploader name="photo_url" kind="member" single imagesOnly maxMB={10} label="사진 올리기" initial={m?.photo_url ? [{ name: "현재 사진", url: m.photo_url }] : []} onBusy={setBusy} />
      </div>
      {ta("career", "경력", dated(m?.career), "한 줄에 한 항목. 날짜가 있으면 「2014. 03. | 내용」 형식으로 입력")}
      {ta("education", "학력", dated(m?.education), "한 줄에 한 항목. 「2019. 02. | 내용」 형식")}
      {ta("interests", "연구관심분야", (m?.interests ?? []).join("\n"), "한 줄에 한 항목", 4)}
      {ta("papers", "국외 발표논문", (m?.papers ?? []).join("\n"), "한 줄에 한 편 (최신순). 국내 발표논문을 비워 두면 「국내외 발표논문」 한 항목으로 표시됩니다.", 6)}
      {ta("papers_kr", "국내 발표논문", (m?.papers_kr ?? []).join("\n"), "한 줄에 한 편 (최신순)", 6)}
      {ta("conferences", "국내외 학술대회발표", (m?.conferences ?? []).join("\n"), "한 줄에 한 건 (최신순). 교수진 페이지에는 표시되지 않습니다.", 5)}
      {ta("awards", "수상 및 포상내역", dated(m?.awards), "한 줄에 한 항목. 「2017. 07. | 내용」 형식")}
      {state?.error && <p className="rounded bg-[#fdf1f0] px-4 py-3 text-[14.5px] text-[#b42318]" role="alert">{state.error}</p>}
      <div className="flex justify-center gap-2 border-t border-line pt-7">
        <Link href="/admin/members" className="btn btn-line">취소</Link>
        <SubmitButton disabled={busy}>{m ? "저장하기" : "등록하기"}</SubmitButton>
      </div>
    </form>
  );
}
