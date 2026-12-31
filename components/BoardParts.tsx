import Image from "next/image";
import Link from "next/link";
import type { SessionUser } from "@/lib/auth";
import { Board, COMMUNITY_BOARDS, boardPath } from "@/lib/boards";
import { Post, fmtDate } from "@/lib/data";
import { deletePostAction } from "@/lib/actions";
import ConfirmButton from "./ConfirmButton";

export function BoardHead({ board }: { board: Board }) {
  return (
    <>
      <div className="page-head">
        <p className="eyebrow">{board.en}</p>
        <h1 className="sec-title mt-1">{board.community ? "커뮤니티" : board.label}</h1>
      </div>
      {board.community && (
        <div className="no-scrollbar -mx-5 mb-[clamp(20px,2.4vw,44px)] overflow-x-auto px-5 md:mx-0 md:px-0">
          <ul className="flex min-w-max border-b border-[#bcbcbc] md:min-w-0">
            {COMMUNITY_BOARDS.map((b) => {
              const on = b.key === board.key;
              return (
                <li key={b.key} className="md:flex-1">
                  <Link
                    href={boardPath(b)}
                    aria-current={on ? "page" : undefined}
                    className={`relative block whitespace-nowrap px-4 py-3.5 text-center text-[16px] md:px-1 lg:text-[clamp(14.5px,0.98vw,17px)] ${
                      on ? "font-semibold text-black" : "font-light text-[#939393] hover:text-[#555]"
                    }`}
                  >
                    {b.label}
                    {on && <span className="absolute inset-x-[14%] -bottom-px h-[3px] bg-black" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </>
  );
}

export function StaffGate({ user, next }: { user: SessionUser | null; next: string }) {
  return (
    <div className="mx-auto max-w-[560px] rounded-[14px] bg-pale px-6 py-14 text-center">
      <svg width="44" height="44" viewBox="0 0 24 24" className="mx-auto text-navy" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
        <path d="M8 10.5V7.5a4 4 0 018 0v3" />
      </svg>
      <p className="mt-4 text-[19px] font-semibold">연구소 구성원 전용 게시판입니다</p>
      {user ? (
        <p className="mt-2 text-[15px] font-light leading-[1.6] text-body">
          현재 <strong className="font-semibold">일반 방문자</strong> 권한으로 로그인되어 있습니다.
          <br />
          관리자 승인 후 연구소 구성원 권한이 부여되면 이용하실 수 있습니다.
        </p>
      ) : (
        <>
          <p className="mt-2 text-[15px] font-light leading-[1.6] text-body">
            커뮤니티는 관리자와 연구소 구성원만 이용할 수 있습니다.
            <br />
            로그인 후 이용해 주세요.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link href={`/login?next=${encodeURIComponent(next)}`} className="btn btn-navy">
              로그인
            </Link>
            <Link href="/signup" className="btn btn-line">
              회원가입
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export function Empty({ text = "등록된 게시글이 없습니다." }: { text?: string }) {
  return <p className="border-y border-line py-20 text-center text-[16px] font-light text-[#8a8f96]">{text}</p>;
}

export function Pagination({ page, total, perPage, href }: { page: number; total: number; perPage: number; href: (p: number) => string }) {
  const last = Math.max(1, Math.ceil(total / perPage));
  if (last <= 1) return null;
  const start = Math.max(1, Math.min(page - 2, last - 4));
  const pages = Array.from({ length: Math.min(5, last) }, (_, i) => start + i);
  const arrow = (p: number, label: string, d: string, disabled: boolean) =>
    disabled ? (
      <span className="flex h-9 w-9 items-center justify-center text-[#c9cdd2]" aria-hidden>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={d} /></svg>
      </span>
    ) : (
      <Link href={href(p)} aria-label={label} className="flex h-9 w-9 items-center justify-center rounded text-[#555] hover:bg-pale">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={d} /></svg>
      </Link>
    );
  return (
    <nav className="mt-9 flex items-center justify-center gap-1" aria-label="페이지 이동">
      {arrow(page - 1, "이전 페이지", "M9 2L4 7l5 5", page <= 1)}
      {pages.map((p) => (
        <Link
          key={p}
          href={href(p)}
          aria-current={p === page ? "page" : undefined}
          className={`flex h-9 min-w-9 items-center justify-center rounded px-2 text-[15px] ${
            p === page ? "bg-navy font-semibold text-white" : "text-[#666] hover:bg-pale"
          }`}
        >
          {p}
        </Link>
      ))}
      {arrow(page + 1, "다음 페이지", "M5 2l5 5-5 5", page >= last)}
    </nav>
  );
}

export function SearchBox({ action, q }: { action: string; q?: string }) {
  return (
    <form action={action} className="mx-auto mt-8 flex w-full max-w-[320px]" role="search">
      <label className="sr-only" htmlFor="board-q">
        검색어
      </label>
      <input id="board-q" name="q" defaultValue={q} placeholder="Search" className="input !min-h-[42px] rounded-r-none border-r-0 !text-[15px]" />
      <button className="flex w-[46px] shrink-0 items-center justify-center rounded-r-[4px] border border-[#d5d9de] bg-white text-[#666] hover:text-navy" aria-label="검색">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="5" /><path d="M11 11l3.5 3.5" /></svg>
      </button>
    </form>
  );
}

const Clip = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="inline text-[#777]" aria-label="첨부파일 있음">
    <path d="M13 7.5l-5 5a3.2 3.2 0 01-4.5-4.5l5.3-5.3a2.1 2.1 0 013 3L6.6 11a1 1 0 01-1.5-1.5L9.8 5" />
  </svg>
);

/* 논문: 구분 + 제목 리스트 */
export function JournalList({ board, posts }: { board: Board; posts: Post[] }) {
  return (
    <ul className="border-t border-[#4c4c4c]">
      {posts.map((p) => (
        <li key={p.id} className="border-b border-line">
          <Link href={`${boardPath(board)}/${p.id}`} className="group flex flex-col gap-1 px-1 py-5 md:flex-row md:gap-3 lg:px-3 lg:py-[clamp(20px,1.6vw,30px)]">
            {p.category && <span className="shrink-0 text-[14px] font-medium text-[#1d8fd6] lg:text-[clamp(13px,0.82vw,15px)]">{p.category}</span>}
            <span className="text-[15.5px] leading-[1.5] text-[#222] group-hover:text-navy group-hover:underline lg:text-[clamp(14px,0.86vw,15.5px)]">{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* 학술대회: 구분별 인용 목록 */
export function GroupedList({ board, posts, user }: { board: Board; posts: Post[]; user: SessionUser | null }) {
  const canEdit = (p: Post) => !!user && (user.role === "admin" || (user.role === "member" && p.author_id === user.id));
  return (
    <div className="space-y-10">
      {(board.categories ?? [""]).map((cat) => {
        const items = posts.filter((p) => p.category === cat);
        return (
          <section key={cat}>
            <h2 className="bg-[#d5d9dd] px-4 py-2.5 text-[16px] font-semibold lg:text-[clamp(14.5px,0.9vw,16.5px)]">{cat}</h2>
            {items.length === 0 ? (
              <p className="border-b border-line px-4 py-8 text-center text-[15px] font-light text-[#8a8f96]">등록된 내용이 없습니다.</p>
            ) : (
              <ul>
                {items.map((p) => (
                  <li key={p.id} className="flex items-start gap-3 border-b border-line px-2 py-3.5 lg:px-4">
                    <p className="min-w-0 flex-1 text-[14.5px] font-light leading-[1.6] text-[#333] lg:text-[clamp(13px,0.8vw,14.5px)]">{p.title}</p>
                    {canEdit(p) && (
                      <span className="flex shrink-0 gap-1.5">
                        <Link href={`${boardPath(board)}/${p.id}/edit`} className="btn btn-line btn-sm !h-7 !px-2.5 !text-[12.5px]">수정</Link>
                        <form action={deletePostAction}>
                          <input type="hidden" name="id" value={p.id} />
                          <ConfirmButton message="이 항목을 삭제하시겠습니까?" className="btn btn-danger btn-sm !h-7 !px-2.5 !text-[12.5px]">삭제</ConfirmButton>
                        </form>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

/* 일반 게시판 표 */
export function TableList({ board, posts, total, page }: { board: Board; posts: Post[]; total: number; page: number }) {
  return (
    <div>
      <div className="hidden border-b border-t-2 border-b-line border-t-[#333] py-4 text-center text-[15px] font-semibold md:grid md:grid-cols-[80px_1fr_70px_150px_110px] lg:text-[clamp(13.5px,0.8vw,14px)]">
        <span>번호</span>
        <span>제목</span>
        <span>첨부</span>
        <span>작성자</span>
        <span>등록일</span>
      </div>
      <ul className="border-t-2 border-[#333] md:border-t-0">
        {posts.map((p, i) => (
          <li key={p.id} className="border-b border-line">
            <Link
              href={`${boardPath(board)}/${p.id}`}
              className="group block px-1 py-4 md:grid md:grid-cols-[80px_1fr_70px_150px_110px] md:items-center md:px-0 md:py-[clamp(16px,1.35vw,26px)] md:text-center"
            >
              <span className="hidden text-[15px] text-[#555] md:block">{total - (page - 1) * board.perPage - i}</span>
              <span className="block text-[16px] leading-[1.5] text-[#222] group-hover:text-navy group-hover:underline md:px-4 md:text-left lg:text-[clamp(14px,0.84vw,15px)]">
                {p.title}
                {!!p.comment_count && <span className="ml-1.5 text-[13.5px] font-semibold text-navy">[{p.comment_count}]</span>}
                {p.attachments.length > 0 && <span className="ml-1.5 md:hidden"><Clip /></span>}
              </span>
              <span className="hidden md:block">{p.attachments.length > 0 && <Clip />}</span>
              <span className="mt-1.5 inline-block text-[13.5px] font-light text-[#777] md:mt-0 md:block md:text-[15px] md:text-[#444]">{p.author_name}</span>
              <span className="ml-2.5 inline-block text-[13.5px] font-light text-[#999] md:ml-0 md:block md:text-[15px] md:text-[#444]">{fmtDate(p.created_at, true)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 연구활동 갤러리 */
export function GalleryList({ board, posts }: { board: Board; posts: Post[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-[1.2%] lg:gap-y-[clamp(24px,2.4vw,46px)]">
      {posts.map((p) => (
        <li key={p.id}>
          <Link href={`${boardPath(board)}/${p.id}`} className="group block">
            <div className="relative aspect-[4/3] overflow-hidden bg-pale">
              {p.thumbnail_url && (
                <Image
                  src={p.thumbnail_url}
                  alt={p.title}
                  fill
                  sizes="(min-width:1024px) 20vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  unoptimized={/^https?:/.test(p.thumbnail_url)}
                />
              )}
            </div>
            <p className="mt-3 line-clamp-2 text-[15px] leading-[1.45] text-[#222] group-hover:text-navy lg:text-[clamp(13.5px,0.82vw,15px)]">{p.title}</p>
            <p className="mt-1 text-[13.5px] font-light text-[#999] lg:text-[clamp(13px,0.7vw,13px)]">{fmtDate(p.created_at)}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* 소식: 썸네일 + 요약 */
export function ThumbList({ board, posts }: { board: Board; posts: Post[] }) {
  return (
    <ul className="border-t border-[#4c4c4c]">
      {posts.map((p) => (
        <li key={p.id} className="border-b border-line">
          <Link href={`${boardPath(board)}/${p.id}`} className="group flex gap-4 py-5 lg:gap-[clamp(20px,2.2vw,42px)] lg:py-[clamp(22px,2vw,38px)]">
            <div className="relative aspect-[4/3] w-[32%] max-w-[300px] shrink-0 overflow-hidden rounded-[6px] bg-pale">
              {p.thumbnail_url ? (
                <Image
                  src={p.thumbnail_url}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 300px, 32vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  unoptimized={/^https?:/.test(p.thumbnail_url)}
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <Image src="/img/logo-color.png" alt="" width={1626} height={344} className="w-[62%] opacity-35" />
                </div>
              )}
            </div>
            <div className="flex min-w-0 flex-1 flex-col justify-center">
              <p className="line-clamp-2 text-[16.5px] font-medium leading-[1.4] text-[#111] group-hover:text-navy lg:text-[clamp(15.5px,1.05vw,19.5px)]">{p.title}</p>
              <p className="mt-2 line-clamp-2 text-[14px] font-light leading-[1.6] text-[#666] lg:mt-3 lg:text-[clamp(13px,0.8vw,14.5px)]">{p.body.slice(0, 240)}</p>
              <p className="mt-2 text-[13px] font-light text-[#999] lg:mt-4 lg:text-[clamp(13px,0.7vw,13px)]">
                {fmtDate(p.created_at)} <span className="mx-1.5">·</span> 조회 {p.views}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
