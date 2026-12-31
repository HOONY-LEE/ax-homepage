import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutTabs from "@/components/AboutTabs";
import { getDivisionInfo } from "@/lib/divisions";

type Props = { params: Promise<{ division: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDivisionInfo((await params).division);
  return { title: d ? `${d.name} | 연구소 소개` : "연구소 소개" };
}

export default async function DivisionPage({ params }: Props) {
  const d = getDivisionInfo((await params).division);
  if (!d) notFound();

  return (
    <>
      <AboutTabs active={d.slug} />

      <section className="wrap py-[clamp(40px,6.2vw,120px)]">
        <div className="grid items-center gap-8 md:grid-cols-[29%_1fr] md:gap-[6.5%]">
          <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-pale md:aspect-[446/724] lg:rounded-[clamp(12px,0.85vw,16px)]">
            <Image
              src={d.image}
              alt=""
              fill
              priority
              sizes="(min-width:768px) 24vw, 92vw"
              className="object-cover"
              style={{ objectPosition: d.imagePos }}
            />
          </div>
          <div>
            <h2 className="text-[24px] font-bold leading-[1.35] tracking-[-0.03em] lg:text-[clamp(23.5px,2.03vw,39px)]">
              {d.title.map((line, i) => (
                <span key={i} className="block">
                  {line.map((p, j) => (
                    <span key={j} className={p.green ? "text-green" : undefined}>
                      {p.text}
                    </span>
                  ))}
                </span>
              ))}
            </h2>
            <div className="mt-[clamp(20px,2.9vw,56px)] space-y-[1.9em] text-[15.5px] leading-[1.85] text-[#222] lg:text-[clamp(14px,1.22vw,23.5px)]">
              {d.paragraphs.map((lines, i) => (
                <p key={i}>
                  {lines.map((l, j) => (
                    <span key={j} className="xl:block">
                      {l}{" "}
                    </span>
                  ))}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-pale py-[clamp(48px,7.4vw,142px)]">
        <div className="wrap">
          <h2 className="sec-title text-center">주요 연구영역</h2>
          <ul className="mt-[clamp(22px,2.5vw,48px)] grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-4 lg:gap-[1.1%]">
            {d.areas.map((a) => (
              <li
                key={a.icon}
                className="relative rounded-[14px] bg-[#06315b] px-5 pb-6 pt-7 text-white lg:rounded-[clamp(12px,1.05vw,20px)] lg:px-[clamp(18px,1.95vw,38px)] lg:pb-[clamp(28px,3.6vw,70px)] lg:pt-[clamp(40px,4.4vw,84px)]"
              >
                <Image
                  src={a.icon}
                  alt=""
                  width={150}
                  height={150}
                  className="absolute right-4 top-4 w-8 lg:right-[5%] lg:top-[4.5%] lg:w-[clamp(32px,2.75vw,53px)]"
                />
                <h3 className="text-[19px] font-semibold leading-[1.3] lg:text-[clamp(17px,1.72vw,33px)]">
                  {a.title[0]}
                  <br />
                  {a.title[1]}
                </h3>
                <span className="my-[clamp(14px,1.6vw,30px)] block h-px bg-[#d3d3d3]/80" />
                <ul className="space-y-[0.45em] text-[14.5px] font-light leading-[1.4] lg:text-[clamp(13px,1.34vw,25.5px)]">
                  {a.items.map((it) => (
                    <li key={it} className="flex gap-[0.35em]">
                      <span aria-hidden>•</span>
                      <span className="whitespace-pre-line">{it}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
