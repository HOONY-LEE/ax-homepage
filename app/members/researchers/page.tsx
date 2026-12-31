import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TabScroller from "@/components/TabScroller";
import { getUser, isAdmin } from "@/lib/auth";
import { DIVISIONS } from "@/lib/boards";
import { getResearchers } from "@/lib/data";

export const metadata: Metadata = { title: "연구진" };

type Props = { searchParams: Promise<{ division?: string }> };

const greenBadge = (pos: string) => /주임|연구원$/.test(pos) && !/수석|책임|선임/.test(pos) && pos !== "연구원";

export default async function ResearchersPage({ searchParams }: Props) {
  const { division } = await searchParams;
  const active = division && DIVISIONS.includes(division) ? division : "";
  const [list, user] = await Promise.all([getResearchers(active || undefined), getUser()]);
  const admin = isAdmin(user);
  const tabs = [{ label: "전체보기", value: "" }, ...DIVISIONS.map((d) => ({ label: d, value: d }))];

  return (
    <div className="wrap pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head">
        <p className="eyebrow">Researchers</p>
        <h1 className="sec-title mt-1">연구진</h1>
      </div>

      <TabScroller className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <ul className="flex min-w-max border-b border-[#bcbcbc] md:min-w-0" role="tablist">
          {tabs.map((t) => {
            const on = t.value === active;
            return (
              <li key={t.label} className="md:flex-1">
                <Link
                  role="tab"
                  aria-selected={on}
                  href={t.value ? `/members/researchers?division=${encodeURIComponent(t.value)}` : "/members/researchers"}
                  scroll={false}
                  className={`relative block whitespace-nowrap px-4 py-3.5 text-center text-[16px] md:px-1 lg:py-[clamp(14px,1.35vw,26px)] lg:text-[clamp(14.5px,1.17vw,22.5px)] ${
                    on ? "font-medium text-black" : "font-light text-[#939393] hover:text-[#555]"
                  }`}
                >
                  {t.label}
                  {on && <span className="absolute inset-x-[18%] -bottom-px h-[3px] bg-black" />}
                </Link>
              </li>
            );
          })}
        </ul>
      </TabScroller>

      {admin && (
        <div className="mt-5 flex justify-end gap-2">
          <Link href="/admin/members" className="btn btn-line btn-sm">
            연구진 관리
          </Link>
          <Link href="/admin/members/new" className="btn btn-navy btn-sm">
            연구진 등록
          </Link>
        </div>
      )}

      {list.length === 0 ? (
        <p className="py-24 text-center text-[16px] font-light text-[#8a8f96]">
          {active ? `${active}에 등록된 연구진이 없습니다.` : "등록된 연구진이 없습니다."}
        </p>
      ) : (
        <ul className="mt-[clamp(24px,3.4vw,66px)] grid gap-4 md:grid-cols-2 md:gap-x-[3%] md:gap-y-[clamp(16px,2.2vw,42px)]">
          {list.map((m) => (
            <li key={m.id}>
              <Link
                href={`/members/researchers/${m.slug}`}
                className="group flex h-full overflow-hidden rounded-[14px] bg-pale transition-shadow hover:shadow-[0_10px_30px_-14px_rgba(7,52,107,0.35)] lg:rounded-[clamp(12px,0.9vw,18px)]"
              >
                <div className="relative w-[33%] shrink-0 self-stretch bg-sky" style={{ minHeight: "clamp(128px, 14.8vw, 284px)" }}>
                  {m.photo_url ? (
                    <Image
                      src={m.photo_url}
                      alt={`${m.name_ko} 프로필 사진`}
                      fill
                      sizes="(min-width:768px) 14vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      unoptimized={/^https?:/.test(m.photo_url)}
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[40px] font-bold text-white">{m.name_ko.slice(0, 1)}</div>
                  )}
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-center px-4 py-4 lg:px-[8.8%] lg:py-[clamp(16px,1.6vw,30px)]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[20px] font-semibold leading-[1.2] lg:text-[clamp(18px,1.68vw,32px)]">{m.name_ko}</p>
                      {m.name_en && <p className="mt-0.5 text-[14px] font-medium text-navy lg:text-[clamp(13px,1.09vw,21px)]">{m.name_en}</p>}
                    </div>
                    {m.position && (
                      <span
                        className={`mt-0.5 shrink-0 rounded-[4px] px-2 py-1 text-[12.5px] font-medium lg:px-[clamp(8px,1vw,20px)] lg:py-[clamp(3px,0.3vw,6px)] lg:text-[clamp(12.5px,0.98vw,18.5px)] ${
                          greenBadge(m.position) ? "bg-[#ceefd6] text-[#006d00]" : "bg-sky text-navy"
                        }`}
                      >
                        {m.position}
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 text-[13.5px] font-light leading-[1.5] text-body lg:mt-[clamp(10px,1.3vw,25px)] lg:text-[clamp(13px,1.09vw,21px)]">
                    {m.summary && <p>{m.summary}</p>}
                    {m.email && <p className="break-all">{m.email}</p>}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
