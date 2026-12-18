"use client";

import { useActionState, useState } from "react";
import { inquiryAction } from "@/lib/actions";
import FileUploader from "./FileUploader";
import SubmitButton from "./SubmitButton";

export default function InquiryForm({ terms }: { terms: React.ReactNode }) {
  const [state, action] = useActionState(inquiryAction, null);
  const [busy, setBusy] = useState(false);

  if (state?.ok) {
    return (
      <div className="rounded-[14px] bg-pale px-6 py-16 text-center" role="status">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#21b521" strokeWidth="1.6" className="mx-auto"><circle cx="12" cy="12" r="9.5" /><path d="M7.5 12.5l3 3 6-6.5" /></svg>
        <p className="mt-4 text-[20px] font-semibold">문의가 접수되었습니다</p>
        <p className="mt-2 text-[15.5px] font-light text-body">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-6">
      <div>
        <label className="field-label req" htmlFor="name">이름</label>
        <input id="name" name="name" required maxLength={50} autoComplete="name" className="input" />
      </div>
      <div>
        <label className="field-label" htmlFor="affiliation">소속/직책</label>
        <input id="affiliation" name="affiliation" maxLength={100} autoComplete="organization" className="input" />
      </div>
      <fieldset>
        <legend className="field-label req">연락처</legend>
        <div className="flex max-w-[340px] items-center gap-2">
          <input name="phone1" aria-label="연락처 앞자리" required inputMode="numeric" pattern="\d{2,4}" maxLength={4} className="input text-center" />
          <span aria-hidden>-</span>
          <input name="phone2" aria-label="연락처 가운데 자리" required inputMode="numeric" pattern="\d{3,4}" maxLength={4} className="input text-center" />
          <span aria-hidden>-</span>
          <input name="phone3" aria-label="연락처 끝자리" required inputMode="numeric" pattern="\d{4}" maxLength={4} className="input text-center" />
        </div>
      </fieldset>
      <div>
        <label className="field-label req" htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" required autoComplete="email" className="input" />
      </div>
      <div>
        <label className="field-label req" htmlFor="body">내용</label>
        <textarea id="body" name="body" rows={7} required maxLength={5000} className="input" />
      </div>
      <div>
        <span className="field-label">첨부파일</span>
        <FileUploader name="attachments" kind="inquiry" max={3} maxMB={10} onBusy={setBusy} />
      </div>
      {/* 스팸 방지용 숨김 필드 */}
      <div className="hidden" aria-hidden>
        <label>웹사이트<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div>
        <span className="field-label req">개인정보 수집 및 이용 동의</span>
        <div tabIndex={0} className="h-[190px] overflow-y-auto rounded-[4px] border border-[#d5d9de] bg-white px-4 py-3.5 text-[14px] font-light leading-[1.7] text-[#444]">
          {terms}
        </div>
        <label className="mt-3 flex items-start gap-2.5 text-[15px]">
          <input type="checkbox" name="agree" required className="mt-1 h-4 w-4 accent-[#07346b]" />
          <span>개인정보 수집 및 이용에 동의합니다.</span>
        </label>
      </div>
      {state?.error && <p className="rounded bg-[#fdf1f0] px-4 py-3 text-[14.5px] text-[#b42318]" role="alert">{state.error}</p>}
      <div className="pt-2 text-center">
        <SubmitButton className="btn btn-navy !h-[52px] min-w-[180px] !text-[16px]" pendingText="접수 중…" disabled={busy}>문의 접수</SubmitButton>
      </div>
    </form>
  );
}
