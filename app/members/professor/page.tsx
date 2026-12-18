import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProfileView from "@/components/ProfileView";
import { getUser, isAdmin } from "@/lib/auth";
import { getProfessor } from "@/lib/data";

export const metadata: Metadata = { title: "교수진" };

export default async function ProfessorPage() {
  const [prof, user] = await Promise.all([getProfessor(), getUser()]);
  if (!prof) notFound();
  return (
    <ProfileView
      member={prof}
      eyebrow="Professor"
      limit={3}
      showAll
      adminHref={isAdmin(user) ? `/admin/members/${prof.id}` : undefined}
    />
  );
}
