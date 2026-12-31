import Image from "next/image";
import Link from "next/link";
import FieldSlider from "@/components/FieldSlider";

const ACTIVITIES = [
  { en: "Publications", ko: "논문", href: "/research/publications", img: "/img/act-paper.jpg", pos: "center bottom" },
  { en: "Academic Conference", ko: "학술대회", href: "/research/conference", img: "/img/act-conf.jpg", pos: "center bottom" },
  { en: "Column", ko: "칼럼", href: "/research/column", img: "/img/act-column.jpg", pos: "70% bottom" },
];

function SideCircle({ title, sub }: { title: React.ReactNode; sub: string }) {
  return (
    <div className="flex aspect-square w-[min(62vw,230px)] shrink-0 flex-col items-center justify-center rounded-full bg-[#14365b] px-5 text-center text-white lg:w-[clamp(220px,18.8vw,360px)] lg:px-[1.7vw]">
      <p className="text-[19px] font-semibold leading-[1.35] lg:text-[clamp(17px,1.34vw,25.5px)]">{title}</p>
      <span className="my-[0.75em] block h-px w-full bg-white/45 text-[18px] lg:text-[clamp(16px,1.01vw,19.5px)]" />
      <p className="text-[14px] font-light text-white/90 lg:text-[clamp(13px,0.98vw,18.5px)]">{sub}</p>
    </div>
  );
}

function Connector() {
  return (
    <span
      aria-hidden
      className="block h-9 w-0 shrink-0 border-l-2 border-dotted border-white/80 lg:h-0 lg:w-[clamp(20px,2.6vw,50px)] lg:border-l-0 lg:border-t-2"
    />
  );
}

export default function Home() {
  return (
    <>
      {/* 메인 배너 */}
      <section className="relative flex h-[min(88svh,640px)] min-h-[520px] items-center overflow-hidden bg-[#2c3a12] lg:h-[clamp(520px,41.5vw,800px)]">
        <Image
          src="/img/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[76%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/5 lg:from-black/25 lg:via-transparent lg:to-transparent" />
        <div className="wrap relative" style={{ paddingTop: "calc(var(--header-h) * 0.7)" }}>
          <div className="fade-up text-white lg:pl-[3.3%]">
            <h1 className="text-[clamp(24px,6.6vw,30px)] lg:text-[clamp(27px,2.77vw,53px)] font-extralight leading-[1.28] tracking-[-0.03em]">
              기업과 지역 사회의
              <br />
              <strong className="font-bold">지속가능한 성장</strong>을 연구합니다.
            </h1>
            <p className="mt-[clamp(14px,1.1vw,22px)] text-[clamp(15px,1.17vw,22.5px)] font-normal leading-[1.5]">
              대학의 연구 역량과 현장의 실무적 요구를 연결하여
              <br className="hidden sm:block" /> 지역사회와 기업이 공생할 수 있는 실질적 솔루션을 도출합니다.
            </p>
            <Link
              href="/about"
              className="mt-[clamp(22px,1.9vw,36px)] inline-flex h-[clamp(40px,2.4vw,46px)] items-center rounded-[4px] bg-navy px-[clamp(20px,1.5vw,30px)] text-[clamp(14px,0.74vw,14px)] font-medium text-white transition-colors hover:bg-[#0a4690]"
            >
              자세히 보기
            </Link>
          </div>
        </div>
      </section>

      {/* 주요 연구분야 */}
      <section className="py-[clamp(56px,10.6vw,204px)]">
        <div className="wrap">
          <FieldSlider />
        </div>
      </section>

      {/* 연구 활동 및 성과 */}
      <section className="bg-pale py-[clamp(56px,8.3vw,160px)]">
        <div className="wrap">
          <div className="text-center">
            <p className="eyebrow">Activities &amp; Achievements</p>
            <h2 className="sec-title mt-1">연구 활동 및 성과</h2>
          </div>
          <ul className="mt-[clamp(28px,3.4vw,66px)] grid gap-4 md:grid-cols-3 md:gap-[1.6%]">
            {ACTIVITIES.map((a) => (
              <li key={a.ko}>
                <Link
                  href={a.href}
                  className="group relative block aspect-[16/11] overflow-hidden rounded-[14px] bg-white shadow-[0_6px_24px_-12px_rgba(7,52,107,0.25)] md:aspect-[234/276] md:rounded-[clamp(12px,0.9vw,18px)]"
                >
                  <Image
                    src={a.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 27vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    style={{ objectPosition: a.pos }}
                  />
                  {/* 텍스트 가독성을 위한 흰색 그라데이션 */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 via-35% to-white/0 to-70%" />
                  <div className="relative p-[7%] md:p-[12%]">
                    <p className="text-[15px] font-light text-body md:text-[clamp(14px,1.09vw,21px)]">{a.en}</p>
                    <p className="text-[24px] font-semibold leading-[1.25] md:text-[clamp(22px,1.6vw,30.5px)]">{a.ko}</p>
                    <span className="mt-[clamp(12px,1.3vw,26px)] inline-flex h-[clamp(34px,2.5vw,48px)] items-center rounded-[4px] bg-sky px-[clamp(14px,1.25vw,24px)] text-[clamp(13.5px,0.9vw,17px)] font-medium text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                      전체보기
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 학술과 현장을 잇는 연구 */}
      <section className="bg-[#0a1f3c] py-[clamp(56px,9.6vw,184px)] text-white">
        <div className="wrap">
          <div className="text-center">
            <p className="eyebrow !text-green">Academia &amp; Field</p>
            <h2 className="sec-title mt-1">학술과 현장을 잇는 연구</h2>
          </div>
          <div className="mt-[clamp(32px,3.6vw,70px)] flex flex-col items-center justify-center lg:flex-row">
            <SideCircle
              title={
                <>
                  대학의
                  <br />
                  학술적 역량
                </>
              }
              sub="연구·데이터·이론"
            />
            <Connector />
            <div className="flex aspect-square w-[min(80vw,300px)] shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-green bg-white px-6 text-center shadow-[0_0_0_6px_rgba(33,181,33,0.12)] lg:px-[1.8vw] lg:w-[clamp(290px,24.7vw,474px)]">
              <Image src="/img/logo-color.png" alt="지속가능연구소 AX경영전략연구소" width={1626} height={344} className="w-[78%]" />
              <span className="my-[clamp(14px,1.4vw,28px)] block h-px w-full bg-line" />
              <p className="text-[14.5px] font-light leading-[1.5] text-body lg:text-[clamp(13px,1.01vw,19.5px)]">
                ESG를 생존 전략으로 전환하여
                <br />
                지역 사회와 기업의 공생을 위한
                <br />
                실질적 솔루션 도출
              </p>
            </div>
            <Connector />
            <SideCircle
              title={
                <>
                  현장의
                  <br />
                  실무적 요구
                </>
              }
              sub="경영 현대화·생존·혁신"
            />
          </div>
        </div>
      </section>

      {/* 연구가 만드는 변화 */}
      <section className="pt-[clamp(56px,9.4vw,180px)]">
        <div className="text-center">
          <p className="eyebrow">Change</p>
          <h2 className="sec-title mt-1">연구가 만드는 변화</h2>
        </div>
        <div className="relative mt-[clamp(24px,2.6vw,50px)]">
          <div
            className="no-scrollbar overflow-x-auto overscroll-x-contain md:overflow-visible"
            tabIndex={0}
            role="group"
            aria-label="연구가 만드는 변화: 대학 → 기업 → 지역 사회 → 지역 생태계 (좌우로 스크롤)"
          >
            <div className="w-max px-5 md:mx-auto md:w-[min(1450px,88vw)] md:px-0 xl:w-[min(1450px,75.5vw)]">
              <Image
                src="/img/change-graphic.png"
                alt="대학: 실증 연구 및 교육 → 기업: 자생적 혁신 및 생존력 확보 → 지역 사회: 정주 여건 개선 및 인구 유입 → 지역 생태계: 지역 상권 및 생태계 활성화"
                width={3008}
                height={814}
                sizes="(min-width: 768px) 88vw, 760px"
                className="h-[190px] w-auto max-w-none md:h-auto md:w-full"
              />
            </div>
          </div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent md:hidden" />
        </div>
        <p className="mt-3 text-center text-[13px] text-[#8a8f96] md:hidden">← 좌우로 밀어서 전체 내용을 확인하세요 →</p>
      </section>

      {/* 하단 배너 */}
      <section className="pb-[clamp(56px,6vw,116px)] pt-[clamp(36px,4.6vw,88px)]">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[14px] bg-[#0b2a4a] md:rounded-[clamp(12px,0.9vw,18px)]">
            <Image src="/img/cta-bg.jpg" alt="" fill sizes="(min-width:1280px) 80vw, 100vw" className="object-cover object-[50%_12%]" />
            <div className="absolute inset-0 bg-[linear-gradient(100deg,#0a2344_0%,rgba(10,35,68,0.92)_28%,rgba(13,62,74,0.72)_58%,rgba(18,92,66,0.78)_100%)]" />
            <div className="relative flex flex-col gap-6 px-6 py-9 text-white md:flex-row md:items-center md:justify-between md:px-[5.3%] md:py-[clamp(36px,3.7vw,72px)]">
              <p className="text-[clamp(19px,1.58vw,30.5px)] font-extralight leading-[1.42]">
                현장의 실핏줄인 소상공인에게는
                <br />
                이론이 아닌 <strong className="font-bold">생존을 위한 지속가능성 솔루션</strong>이 필요합니다.
              </p>
              <Link
                href="/contact/inquiry"
                className="inline-flex h-[clamp(46px,3.5vw,68px)] w-full shrink-0 items-center justify-center rounded-[4px] border border-white/25 bg-white/20 px-[clamp(28px,3.1vw,60px)] text-[clamp(15px,0.94vw,18px)] font-medium backdrop-blur-sm transition-colors hover:bg-white hover:text-navy md:w-auto"
              >
                문의하기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
