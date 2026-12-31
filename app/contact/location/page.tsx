import type { Metadata } from "next";
import Link from "next/link";
import MapView from "@/components/MapView";
import { SITE } from "@/lib/boards";

export const metadata: Metadata = { title: "오시는길" };

export default function LocationPage() {
  const naverUrl = `https://map.naver.com/p/search/${encodeURIComponent("숭실대학교 숭덕경상관")}`;
  const rows = [
    { k: "주소", v: <>{SITE.address}</> },
    { k: "TEL", v: <><a href={`tel:${SITE.tel}`} className="hover:underline">{SITE.tel}</a> ({SITE.contactName})</> },
    { k: "MAIL", v: <><a href={`mailto:${SITE.email}`} className="hover:underline">{SITE.email}</a> ({SITE.contactName})</> },
  ];
  return (
    <div className="wrap pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head">
        <p className="eyebrow">Contact</p>
        <h1 className="sec-title mt-1">오시는길</h1>
      </div>
      <MapView lat={SITE.lat} lng={SITE.lng} address={SITE.address} title="AX경영전략연구소" />
      <div className="mt-3 flex justify-end">
        <a href={naverUrl} target="_blank" rel="noreferrer noopener" className="btn btn-line btn-sm">
          <span className="font-extrabold text-[#03c75a]">N</span> 네이버 지도에서 보기
        </a>
      </div>
      <div className="mt-[clamp(36px,4.6vw,88px)] grid gap-6 lg:grid-cols-[30%_1fr]">
        <div>
          <h2 className="text-[26px] font-medium lg:text-[clamp(23.5px,1.72vw,33px)]">Information</h2>
          <span className="mt-4 block h-px w-12 bg-[#999]" />
        </div>
        <div>
          <dl>
            {rows.map((r) => (
              <div key={r.k} className="flex border-b border-[#ececec] py-4 text-[15.5px] lg:py-[clamp(16px,1.4vw,27px)] lg:text-[clamp(14px,0.9vw,17px)]">
                <dt className="w-[76px] shrink-0 font-medium lg:w-[clamp(90px,10vw,190px)]">{r.k}</dt>
                <dd className="font-light text-body">{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex justify-end">
            <Link href="/contact/inquiry" className="btn btn-navy min-w-[150px] lg:!h-[clamp(44px,3vw,58px)] lg:!text-[clamp(15px,0.86vw,15.5px)]">문의하기</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
