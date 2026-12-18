import Link from "next/link";
import { redirect } from "next/navigation";
import { PasswordForm } from "@/components/AuthForms";
import { logoutAction } from "@/lib/actions";
import { ROLE_LABEL, getUser } from "@/lib/auth";

export const metadata = { title: "내 정보" };

export default async function MyPage({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const user = await getUser();
  if (!user) redirect("/login?next=/mypage");
  const { welcome } = await searchParams;
  return (
    <div className="mx-auto w-full max-w-[560px] px-5 pb-24">
      <div className="page-head !pb-9">
        <p className="eyebrow">My Page</p>
        <h1 className="sec-title mt-1">내 정보</h1>
      </div>
      {welcome && (
        <p className="mb-6 rounded bg-[#edf8ef] px-4 py-3.5 text-[15px] leading-[1.6] text-[#006d00]" role="status">
          회원가입이 완료되었습니다. 관리자 승인 후 연구소 구성원 권한이 부여됩니다.
        </p>
      )}
      <dl className="divide-y divide-line border-y border-[#333] text-[15.5px]">
        {[
          ["이름", user.name],
          ["이메일", user.email],
          ["권한", ROLE_LABEL[user.role]],
        ].map(([k, v]) => (
          <div key={k} className="flex py-4">
            <dt className="w-24 shrink-0 font-semibold">{k}</dt>
            <dd className="break-all text-body">{v}</dd>
          </div>
        ))}
      </dl>
      {user.role === "visitor" && (
        <p className="mt-4 rounded bg-pale px-4 py-3.5 text-[14px] font-light leading-[1.65] text-body">
          현재 일반 방문자 권한입니다. 관리자가 승인하면 커뮤니티 열람과 게시글·댓글 작성이 가능한 연구소 구성원 권한으로 변경됩니다.
        </p>
      )}
      <div className="mt-5 flex gap-2">
        {user.role === "admin" && <Link href="/admin" className="btn btn-sky">관리자 페이지</Link>}
        <form action={logoutAction}><button className="btn btn-line">로그아웃</button></form>
      </div>
      <h2 className="mb-4 mt-12 text-[19px] font-bold">비밀번호 변경</h2>
      <PasswordForm />
    </div>
  );
}
