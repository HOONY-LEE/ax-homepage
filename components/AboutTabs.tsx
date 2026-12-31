import Link from "next/link";
import TabScroller from "@/components/TabScroller";
import { DIVISION_INFO } from "@/lib/divisions";

/** 연구소 소개 상단 제목 + 분과별 탭 (active: 분과 slug, 연구소 개요는 "") */
export default function AboutTabs({ active }: { active: string }) {
  const tabs = [{ label: "연구소 개요", slug: "" }, ...DIVISION_INFO.map((d) => ({ label: d.name, slug: d.slug }))];
  return (
    <div className="wrap">
      <div className="page-head">
        <p className="eyebrow">Research Institute</p>
        <h1 className="sec-title mt-1">연구소 소개</h1>
      </div>
      <TabScroller className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
        <ul className="flex min-w-max border-b border-[#bcbcbc] md:min-w-0" role="tablist">
          {tabs.map((t) => {
            const on = t.slug === active;
            return (
              <li key={t.label} className="md:flex-1">
                <Link
                  role="tab"
                  aria-selected={on}
                  href={t.slug ? `/about/${t.slug}` : "/about"}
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
    </div>
  );
}
