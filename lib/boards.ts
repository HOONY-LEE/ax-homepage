export type BoardLayout = "journal" | "grouped" | "table" | "gallery" | "thumb";

export type Board = {
  key: string;
  section: "research" | "news";
  label: string;
  en: string;
  layout: BoardLayout;
  /** 구성원(관리자·연구소 구성원)만 열람 가능 */
  staffOnly?: boolean;
  comments?: boolean;
  categories?: string[];
  community?: boolean;
  perPage: number;
};

export const BOARDS: Board[] = [
  {
    key: "publications",
    section: "research",
    label: "논문",
    en: "Publications",
    layout: "journal",
    categories: ["Domestic Journal", "International Journal"],
    perPage: 10,
  },
  {
    key: "conference",
    section: "research",
    label: "학술대회",
    en: "Academic Conference",
    layout: "grouped",
    categories: ["국제학술대회발표", "국내학술대회발표"],
    perPage: 1000,
  },
  {
    key: "column",
    section: "research",
    label: "칼럼",
    en: "Column",
    layout: "table",
    comments: true,
    perPage: 10,
  },
  { key: "free", section: "news", label: "자유게시판", en: "Community", layout: "table", staffOnly: true, comments: true, community: true, perPage: 10 },
  { key: "gallery", section: "news", label: "연구활동 갤러리", en: "Community", layout: "gallery", staffOnly: true, comments: true, community: true, perPage: 12 },
  { key: "article", section: "news", label: "연구소아티클", en: "Community", layout: "table", staffOnly: true, comments: true, community: true, perPage: 10 },
  { key: "summary", section: "news", label: "연구요약", en: "Community", layout: "table", staffOnly: true, comments: true, community: true, perPage: 10 },
  { key: "reference", section: "news", label: "참고자료실", en: "Community", layout: "table", staffOnly: true, comments: true, community: true, perPage: 10 },
  { key: "request", section: "news", label: "수정 요청", en: "Community", layout: "table", staffOnly: true, comments: true, community: true, perPage: 10 },
  { key: "updates", section: "news", label: "소식", en: "News", layout: "thumb", perPage: 6 },
  { key: "notice", section: "news", label: "공지사항", en: "Notice", layout: "table", perPage: 10 },
];

export const COMMUNITY_BOARDS = BOARDS.filter((b) => b.community);

export function getBoard(section: string, key: string) {
  return BOARDS.find((b) => b.section === section && b.key === key) ?? null;
}
export function getBoardByKey(key: string) {
  return BOARDS.find((b) => b.key === key) ?? null;
}
export const boardPath = (b: Board) => `/${b.section}/${b.key}`;

/** 분과 순서: 연구소 소개 탭 · 연구진 탭 공통 */
export const DIVISIONS = ["DX · AX 분과", "지속가능경영 분과", "소상공인 분과", "ESG 분과", "지역소멸 분과"];

export const POSITIONS = ["수석연구원", "책임연구원", "선임연구원", "주임연구원", "연구원"];

export const NAV = [
  { label: "About", href: "/about", items: [{ label: "연구소 소개", href: "/about" }] },
  {
    label: "Members",
    href: "/members/professor",
    items: [
      { label: "교수진", href: "/members/professor" },
      { label: "연구진", href: "/members/researchers" },
    ],
  },
  {
    label: "Research",
    href: "/research/publications",
    items: [
      { label: "논문", href: "/research/publications" },
      { label: "학술대회", href: "/research/conference" },
      { label: "칼럼", href: "/research/column" },
    ],
  },
  {
    label: "News",
    href: "/news/updates",
    items: [
      { label: "커뮤니티", href: "/news/free" },
      { label: "소식", href: "/news/updates" },
      { label: "공지사항", href: "/news/notice" },
    ],
  },
  {
    label: "Contact",
    href: "/contact/inquiry",
    items: [
      { label: "문의하기", href: "/contact/inquiry" },
      { label: "오시는길", href: "/contact/location" },
    ],
  },
];

export const SITE = {
  name: "AX경영전략연구소",
  sub: "지속가능연구소",
  address: "서울 동작구 상도로 369 숭실대학교 숭덕경상관 523호",
  tel: "02-828-7028",
  email: "yjw1774@ssu.ac.kr",
  contactName: "유재원 교수",
  lat: 37.4963,
  lng: 126.9573,
};
