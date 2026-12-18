import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProfileView from "@/components/ProfileView";
import { getUser, isAdmin } from "@/lib/auth";
import { getMemberBySlug } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const m = await getMemberBySlug((await params).slug);
  return { title: m ? `${m.name_ko} ${m.position}`.trim() : "연구진" };
}

export default async function ResearcherPage({ params }: Props) {
  const { slug } = await params;
  const [m, user] = await Promise.all([getMemberBySlug(slug), getUser()]);
  if (!m || m.kind !== "researcher") notFound();
  return (
    <>
      <ProfileView member={m} eyebrow="Researchers" adminHref={isAdmin(user) ? `/admin/members/${m.id}` : undefined} />
      <div className="wrap -mt-[clamp(32px,4vw,80px)] pb-[clamp(56px,6vw,110px)] text-center">
        <Link href="/members/researchers" className="btn btn-line">
          연구진 목록
        </Link>
      </div>
    </>
  );
}
