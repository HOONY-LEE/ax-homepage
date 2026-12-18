import { notFound, redirect } from "next/navigation";
import PostForm from "@/components/PostForm";
import { getUser, isAdmin, isStaff } from "@/lib/auth";
import { boardPath, getBoard } from "@/lib/boards";
import { getPost } from "@/lib/data";

export const metadata = { title: "글 수정" };

export default async function EditPage({ params }: { params: Promise<{ section: string; board: string; id: string }> }) {
  const { section, board: key, id } = await params;
  const board = getBoard(section, key);
  if (!board) notFound();
  const post = await getPost(Number(id));
  if (!post || post.board !== board.key) notFound();
  const user = await getUser();
  const path = boardPath(board);
  if (!isStaff(user) || (!isAdmin(user) && post.author_id !== user!.id)) redirect(path);
  return (
    <div className="wrap-narrow pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head !pb-10">
        <p className="eyebrow">{board.en}</p>
        <h1 className="sec-title mt-1">{board.label} 수정</h1>
      </div>
      <PostForm
        board={{ key: board.key, label: board.label, layout: board.layout, categories: board.categories }}
        backHref={board.layout === "grouped" ? path : `${path}/${post.id}`}
        post={{ id: post.id, category: post.category, title: post.title, body: post.body, meta: post.meta, thumbnail_url: post.thumbnail_url, attachments: post.attachments }}
      />
    </div>
  );
}
