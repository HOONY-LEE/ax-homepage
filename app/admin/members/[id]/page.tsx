import { notFound } from "next/navigation";
import MemberForm from "@/components/MemberForm";
import { DIVISIONS, POSITIONS } from "@/lib/boards";
import { getMemberById } from "@/lib/data";

export default async function AdminMemberEdit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const m = isNew ? null : await getMemberById(Number(id) || 0);
  if (!isNew && !m) notFound();
  return (
    <section className="mx-auto max-w-[920px]">
      <h2 className="mb-6 text-[20px] font-bold">{m ? `${m.name_ko} 프로필 수정` : "연구진 등록"}</h2>
      <MemberForm member={m ? JSON.parse(JSON.stringify(m)) : undefined} divisions={DIVISIONS} positions={POSITIONS} />
    </section>
  );
}
