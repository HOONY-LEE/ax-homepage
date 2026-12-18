import ConfirmButton from "@/components/ConfirmButton";
import { deleteUserAction, setUserRoleAction } from "@/lib/actions";
import { ROLE_LABEL, Role, getUser } from "@/lib/auth";
import { fmtDate } from "@/lib/data";
import { sql } from "@/lib/db";

type U = { id: number; email: string; name: string; affiliation: string; role: Role; created_at: Date };

export default async function AdminUsers() {
  const me = await getUser();
  const users = await sql<U[]>`
    select id, email, name, affiliation, role, created_at from users
    order by (role = 'visitor') desc, created_at desc`;
  const pending = users.filter((u) => u.role === "visitor").length;
  return (
    <section>
      <h2 className="text-[20px] font-bold">회원·권한 관리</h2>
      <p className="mt-1 text-[14.5px] font-light text-body">
        가입한 일반 방문자를 승인하면 연구소 구성원 권한(커뮤니티 열람, 게시글·댓글 작성)이 부여됩니다.
        {pending > 0 && <strong className="ml-2 font-semibold text-navy">승인 대기 {pending}명</strong>}
      </p>
      <ul className="mt-5 border-t-2 border-[#333]">
        {users.map((u) => (
          <li key={u.id} className="flex flex-col gap-3 border-b border-line py-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <p className="text-[16px] font-semibold">
                {u.name}
                <span className={`ml-2 rounded px-2 py-0.5 text-[12.5px] font-medium ${u.role === "visitor" ? "bg-[#fff3d6] text-[#8a5a00]" : u.role === "admin" ? "bg-navy text-white" : "bg-sky text-navy"}`}>
                  {u.role === "visitor" ? "승인 대기 (일반 방문자)" : ROLE_LABEL[u.role]}
                </span>
              </p>
              <p className="mt-0.5 break-all text-[14px] font-light text-body">
                {u.email}{u.affiliation && ` · ${u.affiliation}`} · 가입 {fmtDate(u.created_at)}
              </p>
            </div>
            {u.id === me!.id ? (
              <span className="text-[13.5px] text-[#999]">현재 로그인 계정</span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {u.role === "visitor" && (
                  <form action={setUserRoleAction}>
                    <input type="hidden" name="id" value={u.id} /><input type="hidden" name="role" value="member" />
                    <button className="btn btn-navy btn-sm">구성원 승인</button>
                  </form>
                )}
                {u.role === "member" && (
                  <>
                    <form action={setUserRoleAction}>
                      <input type="hidden" name="id" value={u.id} /><input type="hidden" name="role" value="visitor" />
                      <button className="btn btn-line btn-sm">권한 회수</button>
                    </form>
                    <form action={setUserRoleAction}>
                      <input type="hidden" name="id" value={u.id} /><input type="hidden" name="role" value="admin" />
                      <ConfirmButton message={`${u.name}님을 관리자로 지정하시겠습니까?`} className="btn btn-line btn-sm">관리자 지정</ConfirmButton>
                    </form>
                  </>
                )}
                {u.role === "admin" && (
                  <form action={setUserRoleAction}>
                    <input type="hidden" name="id" value={u.id} /><input type="hidden" name="role" value="member" />
                    <button className="btn btn-line btn-sm">관리자 해제</button>
                  </form>
                )}
                <form action={deleteUserAction}>
                  <input type="hidden" name="id" value={u.id} />
                  <ConfirmButton message={`${u.name}님의 계정을 삭제하시겠습니까?`} className="btn btn-danger btn-sm">삭제</ConfirmButton>
                </form>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
