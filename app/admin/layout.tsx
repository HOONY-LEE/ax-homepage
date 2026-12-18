import Link from "next/link";
import { redirect } from "next/navigation";
import { getUser, isAdmin } from "@/lib/auth";

export const metadata = { title: "관리자", robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  if (!user) redirect("/login?next=/admin");
  if (!isAdmin(user)) redirect("/");
  return (
    <div className="wrap pb-24">
      <div className="page-head !pb-8">
        <p className="eyebrow">Admin</p>
        <h1 className="sec-title mt-1">관리자</h1>
      </div>
      <nav className="no-scrollbar mb-8 flex gap-2 overflow-x-auto border-b border-line pb-3" aria-label="관리자 메뉴">
        <Link href="/admin" className="btn btn-line btn-sm">회원·권한 관리</Link>
        <Link href="/admin/members" className="btn btn-line btn-sm">연구진 관리</Link>
        <Link href="/admin/inquiries" className="btn btn-line btn-sm">문의 내역</Link>
      </nav>
      {children}
    </div>
  );
}
