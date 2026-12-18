"use client";

import Link from "next/link";
import { useActionState } from "react";
import { changePasswordAction, loginAction, signupAction } from "@/lib/actions";
import SubmitButton from "./SubmitButton";

const Err = ({ msg }: { msg?: string }) =>
  msg ? <p className="rounded bg-[#fdf1f0] px-4 py-3 text-[14.5px] text-[#b42318]" role="alert">{msg}</p> : null;

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(loginAction, null);
  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <label className="field-label" htmlFor="email">이메일</label>
        <input id="email" name="email" type="email" autoComplete="username" required className="input" />
      </div>
      <div>
        <label className="field-label" htmlFor="password">비밀번호</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="input" />
      </div>
      <Err msg={state?.error} />
      <SubmitButton className="btn btn-navy !h-[50px] w-full !text-[16px]" pendingText="로그인 중…">로그인</SubmitButton>
      <p className="pt-2 text-center text-[14.5px] font-light text-body">
        아직 계정이 없으신가요? <Link href="/signup" className="font-medium text-navy underline">회원가입</Link>
      </p>
    </form>
  );
}

export function SignupForm() {
  const [state, action] = useActionState(signupAction, null);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="field-label req" htmlFor="name">이름</label>
        <input id="name" name="name" required maxLength={50} autoComplete="name" className="input" />
      </div>
      <div>
        <label className="field-label" htmlFor="affiliation">소속/직책</label>
        <input id="affiliation" name="affiliation" maxLength={100} className="input" placeholder="예) 숭실대학교 벤처중소기업학과 박사과정" />
      </div>
      <div>
        <label className="field-label req" htmlFor="email">이메일</label>
        <input id="email" name="email" type="email" required autoComplete="username" className="input" />
      </div>
      <div>
        <label className="field-label req" htmlFor="password">비밀번호</label>
        <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="input" placeholder="8자 이상" />
      </div>
      <div>
        <label className="field-label req" htmlFor="password2">비밀번호 확인</label>
        <input id="password2" name="password2" type="password" required minLength={8} autoComplete="new-password" className="input" />
      </div>
      <div className="rounded bg-pale px-4 py-3.5 text-[13.5px] font-light leading-[1.65] text-body">
        <p className="font-medium text-[#222]">개인정보 수집 및 이용 안내</p>
        수집 항목: 이름, 이메일, 비밀번호(암호화 저장), 소속/직책(선택) · 이용 목적: 회원 식별 및 구성원 권한 관리 · 보유 기간: 회원 탈퇴 시까지
      </div>
      <label className="flex items-start gap-2.5 text-[15px]">
        <input type="checkbox" name="agree" required className="mt-1 h-4 w-4 accent-[#07346b]" />
        <span>개인정보 수집 및 이용에 동의합니다. <span className="text-[#e5372b]">*</span></span>
      </label>
      <Err msg={state?.error} />
      <SubmitButton className="btn btn-navy !h-[50px] w-full !text-[16px]" pendingText="가입 처리 중…">회원가입</SubmitButton>
      <p className="pt-2 text-center text-[14.5px] font-light text-body">
        이미 계정이 있으신가요? <Link href="/login" className="font-medium text-navy underline">로그인</Link>
      </p>
    </form>
  );
}

export function PasswordForm() {
  const [state, action] = useActionState(changePasswordAction, null);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label className="field-label" htmlFor="current">현재 비밀번호</label>
        <input id="current" name="current" type="password" required autoComplete="current-password" className="input" />
      </div>
      <div>
        <label className="field-label" htmlFor="password">새 비밀번호</label>
        <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="input" placeholder="8자 이상" />
      </div>
      <div>
        <label className="field-label" htmlFor="password2">새 비밀번호 확인</label>
        <input id="password2" name="password2" type="password" required minLength={8} autoComplete="new-password" className="input" />
      </div>
      <Err msg={state?.error} />
      {state?.ok && <p className="rounded bg-[#edf8ef] px-4 py-3 text-[14.5px] text-[#006d00]" role="status">{state.message}</p>}
      <SubmitButton className="btn btn-navy">비밀번호 변경</SubmitButton>
    </form>
  );
}
