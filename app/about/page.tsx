import Image from "next/image";
import type { Metadata } from "next";
import { DIVISIONS } from "@/lib/boards";

export const metadata: Metadata = { title: "연구소 소개" };

const CORE = [
  { icon: "/img/icon-field.png", title: "현장성", desc: ["현장의 실제 문제에서", "출발하는 연구"] },
  { icon: "/img/icon-self.png", title: "자생력", desc: ["외부 지원 의존 없는", "생존 기반 마련"] },
  { icon: "/img/icon-co.png", title: "공생", desc: ["기업과 지역 사회의", "동반 성장 방안 모색"] },
];

const FLY = [
  { icon: "/img/fly-univ.png", lines: ["대학의 실증 연구 및", "교육 제공"] },
  { icon: "/img/fly-sme.png", lines: ["중소기업·소상공인의", "자생적 혁신 및 생존력 확보"] },
  { icon: "/img/fly-pop.png", lines: ["정주 여건 개선 및", "인구 유입 촉진"] },
  { icon: "/img/fly-local.png", lines: ["지역 상권 및", "생태계 활성화"] },
];

function SmallCircle({ icon, lines }: { icon: string; lines: string[] }) {
  return (
    <div className="flex aspect-square w-[42vw] max-w-[170px] flex-col items-center justify-center rounded-full bg-pale text-center lg:w-[clamp(150px,12vw,231px)] lg:max-w-none">
      <Image src={icon} alt="" width={313} height={313} className="w-[22%]" />
      <p className="mt-[4%] text-[14.5px] font-light leading-[1.35] text-body lg:text-[clamp(14px,1.3vw,25px)]">
        {lines[0]}
        <br />
        {lines[1]}
      </p>
    </div>
  );
}

function NavyPill({ title, desc, wide }: { title: string; desc: string; wide?: boolean }) {
  return (
    <div
      className={`rounded-[28px] bg-navy px-5 py-4 text-center text-white lg:rounded-full lg:px-[2vw] lg:py-[clamp(12px,1.05vw,20px)] ${
        wide ? "w-full lg:w-[clamp(430px,38vw,730px)]" : "w-[86%] lg:w-[clamp(340px,30vw,576px)]"
      }`}
    >
      <p className="text-[19px] font-semibold lg:text-[clamp(19px,1.75vw,34px)]">{title}</p>
      <p className="mt-0.5 text-[13px] font-light leading-[1.45] text-white/90 lg:text-[clamp(13px,1.12vw,21.5px)]">{desc}</p>
    </div>
  );
}

function Partner({ logo, logoW, name, desc }: { logo: string; logoW: string; name: string; desc: string[] }) {
  return (
    <div className="flex aspect-square w-[42vw] max-w-[190px] shrink-0 flex-col items-center justify-center rounded-full bg-sky px-3 text-center lg:w-[clamp(200px,18.8vw,362px)] lg:max-w-none lg:px-[1.8vw]">
      <Image src={logo} alt="" width={1105} height={295} className={`h-auto ${logoW}`} />
      <p className="mt-[5%] text-[17px] font-semibold lg:text-[clamp(18px,1.85vw,35.5px)]">{name}</p>
      <span className="my-[0.55em] block h-px w-[82%] bg-[#8b97a5] text-[14px] lg:text-[clamp(14px,1.2vw,23px)]" />
      <p className="text-[12.5px] font-light leading-[1.4] text-body lg:text-[clamp(13px,1.2vw,23px)]">
        {desc[0]}
        <br />
        {desc[1]}
      </p>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* 설립목적 */}
      <section>
        <div className="wrap">
          <div className="page-head">
            <p className="eyebrow">Research Institute</p>
            <h1 className="sec-title mt-1">연구소 소개</h1>
          </div>
          <div className="flex flex-col items-center justify-center pb-[clamp(28px,2.2vw,42px)] lg:flex-row">
            <div className="flex">
              <SmallCircle icon="/img/icon-pop.png" lines={["인구 감소 및", "수도권 집중"]} />
              <div className="-ml-[3%]">
                <SmallCircle icon="/img/icon-sme.png" lines={["중소기업 및", "소상공인 붕괴"]} />
              </div>
            </div>
            <div aria-hidden className="relative my-1 h-9 w-0 border-l-2 border-dotted border-[#8a8a8a] lg:mx-[0.4vw] lg:my-0 lg:h-0 lg:w-[clamp(28px,3.9vw,76px)] lg:border-l-0 lg:border-t-2">
              <span className="absolute -bottom-1 -left-[5px] h-2 w-2 rounded-full bg-[#8a8a8a] lg:-right-1 lg:-top-[5px] lg:bottom-auto lg:left-auto" />
            </div>
            <div className="flex w-full max-w-[360px] flex-col items-center gap-4 rounded-[36px] bg-sky p-5 text-center lg:w-auto lg:max-w-none lg:flex-row lg:gap-[1.9vw] lg:rounded-full lg:p-[clamp(10px,1vw,19px)] lg:pr-[clamp(40px,5.8vw,112px)] lg:text-left">
              <div className="flex aspect-square w-[130px] shrink-0 items-center justify-center rounded-full bg-navy text-center text-[20px] font-semibold leading-[1.3] text-white lg:w-[clamp(140px,11vw,212px)] lg:text-[clamp(19px,1.83vw,35px)]">
                지역 소멸
                <br />
                가속화
              </div>
              <p className="pb-2 text-[17px] font-light leading-[1.4] text-navy lg:pb-0 lg:text-[clamp(18px,1.9vw,36.5px)]">
                단순한 경제적 손실을 넘어
                <br />
                <strong className="font-bold">지역 사회의 존립 자체를 위협</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 미션·비전·핵심가치 (상단은 중앙이 아래로 향하는 화살표 형태) */}
      <section className="relative bg-pale">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-[clamp(28px,4.2vw,80px)] bg-white"
          style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
        />
        <div className="wrap pb-[clamp(56px,8.2vw,158px)] pt-[clamp(84px,12.6vw,242px)]">
          <h2 className="sec-title text-center">
            <span className="text-green">AX경영전략연구소</span>의
            <br />
            새로운 ESG 패러다임
          </h2>
          <div className="mt-[clamp(36px,4.7vw,90px)] flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="w-full max-w-[420px] space-y-8 lg:w-auto lg:max-w-none lg:space-y-[clamp(28px,2.9vw,56px)] lg:pt-[2vw]">
              {[
                { icon: "/img/icon-mission.png", t: "MISSION", d: ["지역 중견 중소기업과 소상공인의", "자생력 확보를 위한 실무적 솔루션 제시"] },
                { icon: "/img/icon-vision.png", t: "VISION", d: ["학술과 현장을 연결하여 기업과 지역 사회의", "지속가능한 공생을 실현하는 연구소"] },
              ].map((m) => (
                <div key={m.t} className="flex items-center gap-4 lg:gap-[clamp(14px,1.55vw,30px)]">
                  <div className="flex aspect-square w-[64px] shrink-0 items-center justify-center rounded-full bg-navy lg:w-[clamp(72px,6.4vw,123px)]">
                    <Image src={m.icon} alt="" width={313} height={313} className="w-[56%]" />
                  </div>
                  <div>
                    <h3 className="text-[20px] font-semibold text-navy lg:text-[clamp(20px,2vw,38px)]">{m.t}</h3>
                    <p className="mt-1 text-[14.5px] font-light leading-[1.45] text-body lg:text-[clamp(14.5px,1.4vw,27px)]">
                      {m.d[0]}
                      <br />
                      {m.d[1]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="w-full lg:w-auto">
              <h3 className="text-center text-[20px] font-semibold text-navy lg:text-[clamp(20px,2vw,38px)]">CORE VALUES</h3>
              <ul className="mt-[clamp(10px,1vw,20px)] flex justify-center">
                {CORE.map((c, i) => (
                  <li
                    key={c.title}
                    className={`flex aspect-square w-[32vw] max-w-[190px] shrink-0 flex-col items-center justify-center rounded-full bg-white px-1 text-center lg:w-[clamp(180px,15vw,289px)] lg:max-w-none ${
                      i ? "-ml-[2.4%] lg:-ml-[0.6vw]" : ""
                    }`}
                  >
                    <Image src={c.icon} alt="" width={313} height={313} className="w-[17%]" />
                    <p className="mt-[3%] text-[15px] font-semibold lg:text-[clamp(16px,1.55vw,30px)]">{c.title}</p>
                    <span className="my-[0.5em] block h-px w-[58%] bg-line text-[10px] lg:text-[clamp(11px,1vw,19px)]" />
                    <p className="text-[10.5px] font-light leading-[1.4] text-body xs:text-[12px] lg:text-[clamp(12px,1.22vw,23.5px)]">
                      {c.desc[0]}
                      <br />
                      {c.desc[1]}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 플라이휠 */}
      <section className="relative overflow-hidden bg-[#020f02] py-[clamp(48px,8.5vw,164px)] text-white">
        <Image src="/img/fly-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-[#020f02]/35" />
        <div className="wrap relative">
          <h2 className="sr-only">지역 공생 생태계 모델</h2>
          {/* PC */}
          <div className="relative mx-auto hidden aspect-[2994/1155] w-[min(100%,1440px)] md:block">
            <Image src="/img/fly-pc.png" alt="지역 공생 생태계 모델: 대학의 실증 연구 및 교육 제공, 중소기업·소상공인의 자생적 혁신 및 생존력 확보, 정주 여건 개선 및 인구 유입 촉진, 지역 상권 및 생태계 활성화" fill sizes="(min-width:1280px) 75vw, 92vw" className="object-contain" />
          </div>
          {/* 모바일 */}
          <div className="md:hidden">
            <Image src="/img/fly-mobile.png" alt="지역 공생 생태계 모델" width={1155} height={1155} className="mx-auto w-[78%] max-w-[320px]" />
            <ul className="mx-auto mt-8 max-w-[360px] space-y-2.5">
              {FLY.map((f) => (
                <li key={f.icon} className="flex items-center gap-4 rounded-[6px] bg-white/15 px-4 py-3">
                  <Image src={f.icon} alt="" width={313} height={313} className="w-9 shrink-0" />
                  <p className="text-[16px] font-light leading-[1.35]">
                    {f.lines[0]}
                    <br />
                    {f.lines[1]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 분과 소개 */}
      <section className="py-[clamp(56px,8.2vw,158px)]">
        <div className="wrap text-center">
          <h2 className="sec-title">전문 분야별 분과 운영</h2>
          <p className="mt-1 text-[15px] font-light text-[#606060] lg:text-[clamp(15px,1.35vw,26px)]">
            다양한 경영 현안과 사회적 과제에 대응하는 연구 체계
          </p>
          <div className="mt-[clamp(28px,3.8vw,74px)] flex flex-col items-center">
            <div className="inline-flex rounded-full border-2 border-green bg-white px-[clamp(40px,4.9vw,94px)] py-[clamp(14px,1.35vw,26px)]">
              <Image src="/img/logo-color.png" alt="지속가능연구소 AX경영전략연구소" width={1626} height={344} className="h-[44px] w-auto lg:h-[clamp(48px,4.5vw,86px)]" />
            </div>
            {/* PC: 가로 트리 */}
            <div className="hidden w-full lg:block">
              <div className="dot-v mx-auto h-[clamp(24px,3.3vw,64px)] w-0" />
              <div className="dot-h mx-[9.6%]" />
              <ul className="grid grid-cols-5 gap-[1.8%]">
                {DIVISIONS.map((d) => (
                  <li key={d} className="flex flex-col items-center">
                    <span className="dot-v h-[clamp(20px,2.6vw,50px)] w-0" />
                    <span className="flex h-[clamp(50px,4.1vw,78px)] w-full items-center justify-center rounded-full bg-[#f1f3f4] text-[clamp(16px,1.85vw,35.5px)] font-light">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            {/* 모바일: 세로 트리 */}
            <ul className="flex flex-col items-center lg:hidden">
              {DIVISIONS.map((d) => (
                <li key={d} className="flex flex-col items-center">
                  <span className="dot-v h-6 w-0" />
                  <span className="flex h-[50px] min-w-[210px] items-center justify-center rounded-full bg-[#f1f3f4] px-8 text-[18px] font-light">
                    {d}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 산학협력 */}
      <section className="bg-pale py-[clamp(56px,8.2vw,158px)]">
        <div className="wrap">
          <h2 className="sec-title text-center">
            투명한 거버넌스와
            <br />
            <span className="text-green">산학협력 네트워크</span>
          </h2>

          {/* PC */}
          <div className="mt-[clamp(32px,4.1vw,80px)] hidden items-center justify-center lg:flex">
            <Partner logo="/img/partner-saeshin.png" logoW="w-[42%]" name="세신유나이티드" desc={["사업 컨소시엄 및", "사내연구소 R&D 협업"]} />
            <div className="relative flex flex-col items-center gap-[clamp(16px,2.1vw,40px)] px-[clamp(24px,3.3vw,64px)]">
              {/* 좌우 연결 점선 */}
              <span aria-hidden className="dot-h absolute left-0 top-1/2 w-[clamp(24px,3.3vw,64px)]" />
              <span aria-hidden className="dot-h absolute right-0 top-1/2 w-[clamp(24px,3.3vw,64px)]" />
              <span aria-hidden className="absolute left-[clamp(-40px,-2vw,-20px)] top-[14%] h-[14%] w-[clamp(44px,5.3vw,104px)] rounded-tl-sm border-l-2 border-t-2 border-dotted border-[#7f7f7f]" />
              <span aria-hidden className="absolute right-[clamp(-40px,-2vw,-20px)] top-[14%] h-[14%] w-[clamp(44px,5.3vw,104px)] rounded-tr-sm border-r-2 border-t-2 border-dotted border-[#7f7f7f]" />
              <NavyPill wide title="운영위원회" desc="연구소 사업계획, 예·결산 심의, 규정 개폐 의결(임기 2년)" />
              <span aria-hidden className="dot-v absolute left-1/2 top-[30%] h-[9%] w-0" />
              <NavyPill title="연구소장" desc="연구소 대표 및 제반업무 총괄" />
              <span aria-hidden className="dot-v absolute left-1/2 top-[63%] h-[9%] w-0" />
              <NavyPill title="연구위원/연구원" desc="전임/비전임 교원 및 박사급 인력" />
            </div>
            <Partner logo="/img/partner-career.png" logoW="w-[36%]" name="커리어플랫폼" desc={["기업 교육 서비스", "전문 파트너십"]} />
          </div>

          {/* 모바일 */}
          <div className="mt-9 flex flex-col items-center lg:hidden">
            <div className="flex w-full max-w-[400px] flex-col items-center">
              <NavyPill wide title="운영위원회" desc="연구소 사업계획, 예·결산 심의, 규정 개폐 의결(임기 2년)" />
              <span className="dot-v h-5 w-0" />
              <NavyPill title="연구소장" desc="연구소 대표 및 제반업무 총괄" />
              <span className="dot-v h-5 w-0" />
              <NavyPill title="연구위원/연구원" desc="전임/비전임 교원 및 박사급 인력" />
            </div>
            <div className="mt-0 flex w-full max-w-[400px] flex-col items-center">
              <span className="dot-v h-6 w-0" />
              <span className="h-5 w-[52%] rounded-t-sm border-x-2 border-t-2 border-dotted border-[#7f7f7f]" />
              <div className="flex w-full justify-center gap-[4%]">
                <Partner logo="/img/partner-saeshin.png" logoW="w-[46%]" name="세신유나이티드" desc={["사업 컨소시엄 및", "사내연구소 R&D 협업"]} />
                <Partner logo="/img/partner-career.png" logoW="w-[40%]" name="커리어플랫폼" desc={["기업 교육 서비스", "전문 파트너십"]} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
