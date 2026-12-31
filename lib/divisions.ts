/** 연구소 소개 > 분과별 소개 페이지 내용 */
export type DivisionInfo = {
  slug: string;
  /** 탭·연구진 분과 값 (lib/boards.ts 의 DIVISIONS 와 동일 문자열) */
  name: string;
  image: string;
  imagePos?: string;
  /** 제목 2줄. [강조(녹색), 일반] 조각의 배열 */
  title: { text: string; green?: boolean }[][];
  paragraphs: string[][];
  areas: { icon: string; title: [string, string]; items: string[] }[];
};

export const DIVISION_INFO: DivisionInfo[] = [
  {
    slug: "dx-ax",
    name: "DX · AX 분과",
    image: "/img/about/dxax.jpg",
    title: [[{ text: "디지털과 AI 기술", green: true }, { text: "을" }], [{ text: "실제 경영의 변화로 연결합니다." }]],
    paragraphs: [
      ["DX·AX 분과는 디지털 전환(DX)과 인공지능 전환(AX)을 통해", "기업의 업무 방식과 의사결정을 개선하는 방안을 연구합니다."],
      ["업무 흐름과 데이터 활용 수준을 분석하여 기술 적용이 필요한 과제를 도출하고,", "조직의 여건에 맞는 도입·활용 방향을 모색합니다."],
      [
        "반복업무의 자동화, 데이터 기반 의사결정, AI를 활용한 업무 고도화와 함께",
        "구성원의 활용역량과 조직의 변화 과정을 살펴보며",
        "기술이 실질적인 경영성과로 이어지는 조건을 탐구합니다.",
      ],
    ],
    areas: [
      { icon: "/img/about/dxax-1.png", title: ["디지털·AI", "전환전략"], items: ["기업 전환 수준 진단", "적용과제 발굴", "단계별 추진방안"] },
      { icon: "/img/about/dxax-2.png", title: ["업무혁신 및", "자동화"], items: ["업무 절차 개선", "반복업무 자동화", "생산성 향상 방안"] },
      { icon: "/img/about/dxax-3.png", title: ["데이터 기반", "의사결정"], items: ["경영데이터의\n수집·분석·활용", "의사결정 지원체계"] },
      { icon: "/img/about/dxax-4.png", title: ["AI 활용 및", "조직 변화"], items: ["직무별 AI 활용", "구성원 역량 강화", "기술 도입 후 변화관리"] },
    ],
  },
  {
    slug: "sustainability",
    name: "지속가능경영 분과",
    image: "/img/about/sustain.jpg",
    title: [[{ text: "기업이 오래 생존하고,", green: true }], [{ text: "꾸준히 성장", green: true }, { text: "하는 경영의 조건을 연구합니다." }]],
    paragraphs: [
      ["지속가능경영 분과는 변화하는 경영환경 속에서", "기업이 경쟁력을 유지하고 장기적으로 성장할 수 있는 전략을 연구합니다."],
      ["기업의 성장단계와 보유자원을 바탕으로 사업모델, 조직 운영, 경영성과를", "종합적으로 살펴보고 지속성장의 조건을 탐구합니다."],
      [
        "시장 변화에 대응하는 경영전략부터 새로운 성장기회의 발굴,",
        "조직의 실행역량과 위기 대응력 강화까지",
        "기업의 미래를 준비하는 경영체계를 모색합니다.",
      ],
    ],
    areas: [
      { icon: "/img/about/sustain-1.png", title: ["중장기", "경영전략"], items: ["시장환경과\n기업역량 분석", "성장단계별 전략과\n발전경로"] },
      { icon: "/img/about/sustain-2.png", title: ["사업모델", "혁신"], items: ["고객가치 재정립", "수익구조 개선", "신사업 기회와\n사업전환 방향"] },
      { icon: "/img/about/sustain-3.png", title: ["조직 및", "자원 관리"], items: ["인적·재무·관계\n자원의 활용", "조직 실행역량\n강화 방안"] },
      { icon: "/img/about/sustain-4.png", title: ["성과관리 및", "위기 대응"], items: ["경영성과 관리체계", "위험요인 분석", "기업 회복역량"] },
    ],
  },
  {
    slug: "small-business",
    name: "소상공인 분과",
    image: "/img/about/smallbiz.jpg",
    imagePos: "50% center",
    title: [[{ text: "현장의 작은 변화를" }], [{ text: "사업의 지속가능한 경쟁력", green: true }, { text: "으로 연결합니다." }]],
    paragraphs: [
      ["소상공인 분과는 소규모 사업체가 마주하는 경영 현안을 분석하고,", "안정적인 운영과 지속적인 성장을 위한 방안을 연구합니다."],
      ["상권과 고객의 변화, 매출과 비용 구조, 운영방식을 함께 살펴보며", "사업자의 여건에 맞는 현실적인 개선방향을 모색합니다."],
      [
        "창업 준비부터 경영 안정, 사업 확장과 전환에 이르기까지",
        "사업의 단계별 과제를 다루며,",
        "제한된 인력과 자원 안에서도 경쟁력을 높일 수 있는 실행방안을 탐구합니다.",
      ],
    ],
    areas: [
      { icon: "/img/about/smallbiz-1.png", title: ["상권 및", "고객 분석"], items: ["상권 특성·소비행태", "핵심 고객", "시장기회"] },
      { icon: "/img/about/smallbiz-2.png", title: ["운영 및", "수익성 개선"], items: ["매출·비용 구조 분석", "상품·서비스 구성", "운영 효율화 방안"] },
      { icon: "/img/about/smallbiz-3.png", title: ["마케팅 및", "고객관계"], items: ["브랜드 차별화", "판로 확대", "고객 확보·유지"] },
      { icon: "/img/about/smallbiz-4.png", title: ["성장 및", "사업전환"], items: ["창업 준비", "사업 확장", "업종·BM 전환 방안"] },
    ],
  },
  {
    slug: "esg",
    name: "ESG 분과",
    image: "/img/about/esg.jpg",
    title: [[{ text: "환경과 사회에 대한 책임", green: true }, { text: "을" }], [{ text: "경영의 기준과 실행으로 연결합니다." }]],
    paragraphs: [
      ["ESG 분과는 환경(Environment) · 사회(Social) · 지배구조(Governance)를", "기업의 의사결정과 운영에 반영하는 방안을 연구합니다."],
      ["기업의 업종과 규모, 이해관계자의 요구를 고려해", "책임경영의 주요 과제를 분석하고 기업 여건에 맞는 실천방향을 모색합니다."],
      ["ESG 현황 진단부터 실행과제의 도출, 성과 점검과 개선에 이르기까지", "책임경영이 일상적인 경영활동에 정착할 수 있는 체계를 탐구합니다."],
    ],
    areas: [
      { icon: "/img/about/esg-1.png", title: ["ESG 진단 및", "주요 이슈 분석"], items: ["기업의 ESG 현황", "이해관계자 요구", "우선 추진과제"] },
      { icon: "/img/about/esg-2.png", title: ["환경 및", "사회적 책임"], items: ["자원 효율", "환경영향 관리", "구성원·지역사회를\n고려한 경영방안"] },
      { icon: "/img/about/esg-3.png", title: ["지배구조 및", "윤리경영"], items: ["투명한 의사결정", "책임 있는 조직 운영", "윤리경영 체계"] },
      { icon: "/img/about/esg-4.png", title: ["ESG 실행 및", "성과관리"], items: ["실행계획·관리지표", "성과 점검", "이해관계자 소통방안"] },
    ],
  },
  {
    slug: "regional",
    name: "지역소멸 분과",
    image: "/img/about/regional.jpg",
    title: [[{ text: "지역의 자원과 가능성을 연결해" }], [{ text: "사람이 머무는 지역의 미래", green: true }, { text: "를 연구합니다." }]],
    paragraphs: [
      ["지역소멸 분과는 인구감소와 지역경제의 활력 저하가", "산업, 일자리, 생활환경에 미치는 영향을 연구합니다."],
      ["지역마다 다른 인구구조와 산업 기반, 고유 자원을 분석하고", "지역의 여건에 맞는 지속가능한 발전방향을 모색합니다."],
      [
        "정주 여건 개선과 지역산업의 경쟁력 강화,",
        "지역자원을 활용한 경제활동을 함께 살펴보며",
        "사람이 머물고 일하며 살아갈 수 있는 지역의 조건을 탐구합니다.",
      ],
    ],
    areas: [
      { icon: "/img/about/regional-1.png", title: ["인구 및", "지역현황 분석"], items: ["인구구조 변화", "생활환경과\n지역경제 현황", "지역별 주요 과제"] },
      { icon: "/img/about/regional-2.png", title: ["지역산업 및", "일자리"], items: ["지역 특화산업 육성", "창업 기반 조성", "지속가능한 일자리"] },
      { icon: "/img/about/regional-3.png", title: ["정주 여건 및", "지역활력"], items: ["생활서비스 접근성", "청년 정착", "삶의 질 향상 방안"] },
      { icon: "/img/about/regional-4.png", title: ["지역자원 및", "협력모델"], items: ["지역 고유자원 활용", "주민·기업·공공부문\n간 협력방안"] },
    ],
  },
];

export const getDivisionInfo = (slug: string) => DIVISION_INFO.find((d) => d.slug === slug) ?? null;
export const divisionHref = (name: string) => {
  const d = DIVISION_INFO.find((x) => x.name === name);
  return d ? `/about/${d.slug}` : "/about";
};
