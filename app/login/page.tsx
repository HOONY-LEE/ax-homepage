import { redirect } from "next/navigation";
import { LoginForm } from "@/components/AuthForms";
import { getUser } from "@/lib/auth";

export const metadata = { title: "로그인" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next = "/" } = await searchParams;
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/";
  if (await getUser()) redirect(safe);
  return (
    <div className="mx-auto w-full max-w-[460px] px-5 pb-24">
      <div className="page-head !pb-9">
        <p className="eyebrow">Login</p>
        <h1 className="sec-title mt-1">로그인</h1>
      </div>
      <LoginForm next={safe} />
      <p className="mt-8 rounded bg-pale px-4 py-3.5 text-[13.5px] font-light leading-[1.65] text-body">
        회원가입 후 관리자 승인을 받으면 <strong className="font-medium">연구소 구성원</strong> 권한이 부여되어 커뮤니티 이용과 게시글 등록이 가능합니다.
      </p>
    </div>
  );
}
