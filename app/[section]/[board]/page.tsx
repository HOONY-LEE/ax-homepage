import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BoardHead, Empty, GalleryList, GroupedList, JournalList, Pagination, SearchBox, StaffGate, TableList, ThumbList } from "@/components/BoardParts";
import { getUser, isStaff } from "@/lib/auth";
import { boardPath, getBoard } from "@/lib/boards";
import { listPosts } from "@/lib/data";

type Props = { params: Promise<{ section: string; board: string }>; searchParams: Promise<{ page?: string; q?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, board } = await params;
  const b = getBoard(section, board);
  return { title: b ? (b.community ? `커뮤니티 - ${b.label}` : b.label) : "게시판" };
}

export default async function BoardPage({ params, searchParams }: Props) {
  const { section, board: key } = await params;
  if (section === "news" && key === "community") redirect("/news/free");
  if (section === "research" && key === "index") redirect("/research/publications");
  const board = getBoard(section, key);
  if (!board) notFound();
  const sp = await searchParams;
  const user = await getUser();
  const path = boardPath(board);

  if (board.staffOnly && !isStaff(user)) {
    return (
      <div className="wrap pb-[clamp(64px,7.5vw,144px)]">
        <BoardHead board={board} />
        <StaffGate user={user} next={path} />
      </div>
    );
  }

  const page = Math.max(1, Number(sp.page) || 1);
  const q = (sp.q ?? "").trim().slice(0, 50);
  const { rows, total } = await listPosts(board.key, page, board.perPage, q || undefined);
  const href = (p: number) => `${path}?${new URLSearchParams({ ...(q ? { q } : {}), page: String(p) })}`;

  return (
    <div className="wrap pb-[clamp(64px,7.5vw,144px)]">
      <BoardHead board={board} />
      {isStaff(user) && (
        <div className="mb-4 flex justify-end">
          <Link href={`${path}/write`} className="btn btn-navy btn-sm">
            {board.layout === "grouped" ? "발표 등록" : "글쓰기"}
          </Link>
        </div>
      )}
      {q && (
        <p className="mb-4 text-[15px] text-body">
          <strong className="font-semibold text-navy">‘{q}’</strong> 검색 결과 {total}건{" "}
          <Link href={path} className="ml-2 underline">전체 보기</Link>
        </p>
      )}
      {board.layout === "grouped" ? (
        <GroupedList board={board} posts={rows} user={user} />
      ) : rows.length === 0 ? (
        <Empty text={q ? "검색 결과가 없습니다." : undefined} />
      ) : board.layout === "journal" ? (
        <JournalList board={board} posts={rows} />
      ) : board.layout === "gallery" ? (
        <GalleryList board={board} posts={rows} />
      ) : board.layout === "thumb" ? (
        <ThumbList board={board} posts={rows} />
      ) : (
        <TableList board={board} posts={rows} total={total} page={page} />
      )}
      {board.layout !== "grouped" && (
        <>
          <Pagination page={page} total={total} perPage={board.perPage} href={href} />
          <SearchBox action={path} q={q} />
        </>
      )}
    </div>
  );
}
