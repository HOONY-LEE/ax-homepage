import ConfirmButton from "@/components/ConfirmButton";
import { deleteInquiryAction, setInquiryHandledAction } from "@/lib/actions";
import { fmtDate } from "@/lib/data";
import { sql } from "@/lib/db";

type Q = { id: number; name: string; affiliation: string; phone: string; email: string; body: string; attachments: { name: string; url: string }[]; handled: boolean; created_at: Date };

export default async function AdminInquiries() {
  const list = await sql<Q[]>`select * from inquiries order by handled, created_at desc limit 300`;
  return (
    <section>
      <h2 className="text-[20px] font-bold">문의 내역</h2>
      <p className="mt-1 text-[14.5px] font-light text-body">문의하기 페이지로 접수된 내용입니다.</p>
      {list.length === 0 ? (
        <p className="mt-5 border-y border-line py-16 text-center font-light text-[#8a8f96]">접수된 문의가 없습니다.</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {list.map((q) => (
            <li key={q.id} className={`rounded-[10px] border px-5 py-4 ${q.handled ? "border-line bg-[#fafafa]" : "border-sky bg-pale"}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[16px] font-semibold">
                  {q.name}
                  {q.affiliation && <span className="ml-2 text-[14px] font-light text-body">{q.affiliation}</span>}
                  <span className={`ml-2 rounded px-2 py-0.5 text-[12.5px] font-medium ${q.handled ? "bg-[#e6e8eb] text-[#555]" : "bg-navy text-white"}`}>{q.handled ? "처리 완료" : "신규"}</span>
                </p>
                <span className="text-[13.5px] font-light text-[#888]">{fmtDate(q.created_at)}</span>
              </div>
              <p className="mt-1 text-[14px] text-body">
                <a href={`tel:${q.phone}`} className="hover:underline">{q.phone}</a> · <a href={`mailto:${q.email}`} className="break-all text-navy hover:underline">{q.email}</a>
              </p>
              <p className="mt-3 whitespace-pre-wrap text-[15px] font-light leading-[1.7] text-[#222]">{q.body}</p>
              {q.attachments.length > 0 && (
                <p className="mt-3 text-[14px]">
                  첨부:{" "}
                  {q.attachments.map((f) => (
                    <a key={f.url} href={f.url} target="_blank" rel="noreferrer" className="mr-3 text-navy underline">{f.name}</a>
                  ))}
                </p>
              )}
              <div className="mt-3 flex gap-1.5">
                <form action={setInquiryHandledAction}>
                  <input type="hidden" name="id" value={q.id} /><input type="hidden" name="handled" value={q.handled ? "0" : "1"} />
                  <button className="btn btn-line btn-sm">{q.handled ? "미처리로 변경" : "처리 완료"}</button>
                </form>
                <form action={deleteInquiryAction}>
                  <input type="hidden" name="id" value={q.id} />
                  <ConfirmButton message="이 문의를 삭제하시겠습니까?" className="btn btn-danger btn-sm">삭제</ConfirmButton>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
