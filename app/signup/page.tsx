import { redirect } from "next/navigation";
import { SignupForm } from "@/components/AuthForms";
import { getUser } from "@/lib/auth";

export const metadata = { title: "회원가입" };

export default async function SignupPage() {
  if (await getUser()) redirect("/mypage");
  return (
    <div className="mx-auto w-full max-w-[460px] px-5 pb-24">
      <div className="page-head !pb-9">
        <p className="eyebrow">Sign up</p>
        <h1 className="sec-title mt-1">회원가입</h1>
      </div>
      <SignupForm />
    </div>
  );
}
