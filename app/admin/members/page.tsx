import Link from "next/link";
import ConfirmButton from "@/components/ConfirmButton";
import { deleteMemberAction, setMemberDivisionAction } from "@/lib/actions";
import { DIVISIONS, POSITIONS } from "@/lib/boards";
import { Member } from "@/lib/data";
import { sql } from "@/lib/db";

export default async function AdminMembers() {
  const members = await sql<Member[]>`select * from members order by (kind = 'professor') desc, sort, id`;
  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold">연구진 관리</h2>
          <p className="mt-1 text-[14.5px] font-light text-body">연구진 등록·삭제와 분과·직함 설정을 할 수 있습니다.</p>
        </div>
        <Link href="/admin/members/new" className="btn btn-navy btn-sm shrink-0">연구진 등록</Link>
      </div>
      <ul className="mt-5 border-t-2 border-[#333]">
        {members.map((m) => (
          <li key={m.id} className="flex flex-col gap-3 border-b border-line py-3.5 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-[16px] font-semibold">
              {m.name_ko} <span className="ml-1 text-[14px] font-light text-body">{m.name_en}</span>
              {m.kind === "professor" && <span className="ml-2 rounded bg-navy px-2 py-0.5 text-[12.5px] font-medium text-white">교수</span>}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              {m.kind === "researcher" && (
                <form action={setMemberDivisionAction} className="flex flex-wrap gap-1.5">
                  <input type="hidden" name="id" value={m.id} />
                  <select name="division" defaultValue={m.division} aria-label="분과" className="input !min-h-[34px] !w-auto !py-1 !text-[14px]">
                    <option value="">분과 미설정</option>
                    {DIVISIONS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                  <select name="position" defaultValue={m.position} aria-label="직함" className="input !min-h-[34px] !w-auto !py-1 !text-[14px]">
                    {!POSITIONS.includes(m.position) && <option>{m.position}</option>}
                    {POSITIONS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                  <button className="btn btn-sky btn-sm">저장</button>
                </form>
              )}
              <Link href={`/admin/members/${m.id}`} className="btn btn-line btn-sm">프로필 수정</Link>
              {m.kind === "researcher" && (
                <form action={deleteMemberAction}>
                  <input type="hidden" name="id" value={m.id} />
                  <ConfirmButton message={`${m.name_ko} 연구진을 삭제하시겠습니까?`} className="btn btn-danger btn-sm">삭제</ConfirmButton>
                </form>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
