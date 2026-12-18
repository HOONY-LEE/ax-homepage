import { notFound, redirect } from "next/navigation";
import PostForm from "@/components/PostForm";
import { getUser, isStaff } from "@/lib/auth";
import { boardPath, getBoard } from "@/lib/boards";

export const metadata = { title: "글쓰기" };

export default async function WritePage({ params }: { params: Promise<{ section: string; board: string }> }) {
  const { section, board: key } = await params;
  const board = getBoard(section, key);
  if (!board) notFound();
  const user = await getUser();
  const path = boardPath(board);
  if (!user) redirect(`/login?next=${encodeURIComponent(`${path}/write`)}`);
  if (!isStaff(user)) redirect(path);
  return (
    <div className="wrap-narrow pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head !pb-10">
        <p className="eyebrow">{board.en}</p>
        <h1 className="sec-title mt-1">{board.label} 등록</h1>
      </div>
      <PostForm board={{ key: board.key, label: board.label, layout: board.layout, categories: board.categories }} backHref={path} />
    </div>
  );
}
