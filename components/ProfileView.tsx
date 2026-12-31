import Image from "next/image";
import Link from "next/link";
import type { Dated, Member } from "@/lib/data";

function DatedList({ items }: { items: Dated[] }) {
  return (
    <ul className="space-y-[0.35em] text-[15px] font-light leading-[1.55] text-body lg:text-[clamp(13.5px,1.09vw,21px)]">
      {items.map((it, i) => (
        <li key={i} className="flex gap-[0.4em]">
          <span aria-hidden>•</span>
          <span>
            {it.date && <strong className="mr-[0.45em] font-semibold text-[#333]">{it.date}</strong>}
            {it.text}
          </span>
        </li>
      ))}
    </ul>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 lg:grid-cols-[23%_1fr] lg:gap-0">
      <h2 className="text-[19px] font-bold lg:text-[clamp(17px,1.47vw,28px)]">{label}</h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function CiteTable({ items }: { items: string[] }) {
  return (
    <ul className="border-y-[1.5px] border-[#4c4c4c]">
      {items.map((t, i) => (
        <li
          key={i}
          className={`border-[#cecece] px-3 py-3.5 text-[14px] font-light leading-[1.5] text-body lg:px-[clamp(12px,0.9vw,18px)] lg:py-[clamp(14px,1.3vw,25px)] lg:text-[clamp(13px,0.87vw,17px)] ${
            i ? "border-t" : ""
          } ${i % 2 ? "bg-pale" : ""}`}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export default function ProfileView({
  member,
  eyebrow,
  adminHref,
}: {
  member: Member;
  eyebrow: string;
  adminHref?: string;
}) {
  const m = member;
  const prof = m.kind === "professor";
  const papersKr = m.papers_kr ?? [];
  // 교수진: 숭실대학교 교수 소개와 같이 국외/국내 발표논문으로만 구성 (학술대회 발표 항목 없음)
  const split = prof || papersKr.length > 0;
  const confs = prof ? [] : m.conferences;

  return (
    <div className="wrap pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="sec-title mt-1">
          {m.name_ko} {m.kind === "professor" ? "교수" : m.position}
        </h1>
        {m.name_en && <p className="mt-[0.5em] text-[15px] font-light text-[#7c7c7c] lg:text-[clamp(13.5px,1.09vw,21px)]">{m.name_en}</p>}
        {adminHref && (
          <Link href={adminHref} className="btn btn-line btn-sm mt-5">
            프로필 수정
          </Link>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[34.3%_1fr] lg:gap-[7.8%]">
        <div className="mx-auto w-full max-w-[420px] lg:max-w-none">
          <div className="relative aspect-[467/314] overflow-hidden rounded-[14px] bg-pale lg:rounded-[clamp(12px,0.85vw,16px)]">
            {m.photo_url ? (
              <Image
                src={m.photo_url}
                alt={`${m.name_ko} 프로필 사진`}
                fill
                sizes="(min-width:1024px) 28vw, 420px"
                className="object-cover object-[center_20%]"
                unoptimized={/^https?:/.test(m.photo_url)}
              />
            ) : (
              <div className="flex h-full items-center justify-center text-[56px] font-bold text-sky">{m.name_ko.slice(0, 1)}</div>
            )}
          </div>
          {m.email && (
            <a
              href={`mailto:${m.email}`}
              className="mt-2.5 flex items-center gap-3 rounded-[4px] bg-pale px-4 py-2.5 text-[15px] text-navy hover:underline lg:px-[clamp(14px,1.15vw,22px)] lg:py-[clamp(9px,0.7vw,14px)] lg:text-[clamp(13.5px,1.09vw,21px)]"
            >
              <Image src="/img/icon-mail.png" alt="" width={313} height={313} className="w-[1.35em] shrink-0" />
              <span className="break-all">{m.email}</span>
            </a>
          )}
        </div>
        <div className="space-y-8 lg:space-y-[clamp(32px,3.6vw,70px)] lg:pt-[0.4vw]">
          {m.career.length > 0 && (
            <div className="grid gap-2 lg:grid-cols-[14%_1fr]">
              <h2 className="text-[19px] font-bold lg:text-[clamp(17px,1.47vw,28px)] lg:leading-[1.2]">경력</h2>
              <DatedList items={m.career} />
            </div>
          )}
          {m.education.length > 0 && (
            <div className="grid gap-2 lg:grid-cols-[14%_1fr]">
              <h2 className="text-[19px] font-bold lg:text-[clamp(17px,1.47vw,28px)] lg:leading-[1.2]">학력</h2>
              <DatedList items={m.education} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-12 space-y-12 lg:mt-[clamp(56px,6.2vw,120px)] lg:space-y-[clamp(56px,5.9vw,114px)]">
        {m.interests.length > 0 && (
          <Row label="연구관심분야">
            <ul className="flex flex-wrap gap-2 lg:gap-[clamp(10px,1.35vw,26px)]">
              {m.interests.map((t) => (
                <li
                  key={t}
                  className="rounded-[4px] border border-[#555] px-3 py-1.5 text-[14.5px] font-light text-[#333] lg:px-[clamp(14px,1.4vw,27px)] lg:py-[clamp(6px,0.5vw,10px)] lg:text-[clamp(13px,1.09vw,21px)]"
                >
                  {t}
                </li>
              ))}
            </ul>
          </Row>
        )}
        {m.papers.length > 0 && (
          <Row label={split ? "국외 발표논문" : "국내외 발표논문"}>
            <CiteTable items={m.papers} />
          </Row>
        )}
        {papersKr.length > 0 && (
          <Row label="국내 발표논문">
            <CiteTable items={papersKr} />
          </Row>
        )}
        {confs.length > 0 && (
          <Row label="국내외 학술대회발표">
            <CiteTable items={confs} />
          </Row>
        )}
        {m.awards.length > 0 && (
          <Row label="수상 및 포상내역">
            <DatedList items={m.awards} />
          </Row>
        )}
      </div>
    </div>
  );
}
