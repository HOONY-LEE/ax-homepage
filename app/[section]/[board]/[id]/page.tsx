import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BoardHead, StaffGate } from "@/components/BoardParts";
import CommentForm from "@/components/CommentForm";
import ConfirmButton from "@/components/ConfirmButton";
import { deleteCommentAction, deletePostAction } from "@/lib/actions";
import { getUser, isAdmin, isStaff } from "@/lib/auth";
import { boardPath, getBoard } from "@/lib/boards";
import { fmtDate, getComments, getPost } from "@/lib/data";

type Props = { params: Promise<{ section: string; board: string; id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, board, id } = await params;
  const b = getBoard(section, board);
  if (!b || b.staffOnly) return { title: b?.label ?? "게시글" };
  const post = await getPost(Number(id));
  return { title: post && post.board === b.key ? post.title : b.label };
}

function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s<>"']+)/g);
  return (
    <>
      {parts.map((p, i) =>
        /^https?:\/\//.test(p) ? (
          <a key={i} href={p} target="_blank" rel="noreferrer noopener" className="break-all text-navy underline">
            {p}
          </a>
        ) : (
          p
        )
      )}
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="bg-[#d5d9dd] px-4 py-2.5 text-[15.5px] font-semibold lg:text-[clamp(14px,0.86vw,15.5px)]">{title}</h2>
      <div className="whitespace-pre-wrap px-2 py-6 text-[15px] font-light leading-[1.8] text-[#333] lg:px-4 lg:py-8 lg:text-[clamp(13.5px,0.82vw,15px)]">{children}</div>
    </section>
  );
}

export default async function PostPage({ params }: Props) {
  const { section, board: key, id } = await params;
  const board = getBoard(section, key);
  if (!board) notFound();
  const path = boardPath(board);
  if (board.layout === "grouped") redirect(path);
  const user = await getUser();

  if (board.staffOnly && !isStaff(user)) {
    return (
      <div className="wrap pb-[clamp(64px,7.5vw,144px)]">
        <BoardHead board={board} />
        <StaffGate user={user} next={`${path}/${id}`} />
      </div>
    );
  }

  const post = await getPost(Number(id), true);
  if (!post || post.board !== board.key) notFound();
  const comments = board.comments ? await getComments(post.id) : [];
  const canEdit = isAdmin(user) || (isStaff(user) && post.author_id === user!.id);
  const images = post.attachments.filter((f) => /\.(png|jpe?g|gif|webp)(\?|$)/i.test(f.url));
  const files = post.attachments.filter((f) => !images.includes(f));
  const pubs = board.key === "publications";

  return (
    <div className="wrap-narrow pb-[clamp(64px,7.5vw,144px)]">
      <div className="page-head !pb-10">
        <p className="eyebrow">{board.en}</p>
        <p className="sec-title mt-1">{board.community ? "커뮤니티" : board.label}</p>
      </div>

      <article>
        <header className="border-b border-line border-t-2 border-t-[#333] px-1 py-6 lg:px-3 lg:py-8">
          <h1 className="text-[20px] font-semibold leading-[1.45] lg:text-[clamp(19px,1.25vw,22.5px)]">
            {post.category && <span className="mr-2 font-medium text-[#1d8fd6]">{post.category}</span>}
            {post.title}
          </h1>
          <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[14px] font-light text-[#888]">
            {board.community && <span>{board.label}</span>}
            {post.author_name && <span>{post.author_name}</span>}
            <span>{fmtDate(post.created_at)}</span>
            <span>조회 {post.views}</span>
          </p>
        </header>

        {pubs ? (
          <div className="space-y-2 pt-8">
            <Block title="Article reference">{post.meta.reference || "-"}</Block>
            <Block title="Keywords">{post.meta.keywords || "-"}</Block>
            <Block title="Abstract">{post.meta.abstract || post.body || "-"}</Block>
          </div>
        ) : (
          <div className="px-1 py-8 lg:px-3 lg:py-12">
            {post.thumbnail_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.thumbnail_url} alt={post.title} className="mx-auto mb-8 max-h-[80vh] max-w-full rounded-[6px]" />
            )}
            {images.map((f) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={f.url} src={f.url} alt={f.name} className="mx-auto mb-6 max-w-full rounded-[6px]" />
            ))}
            {post.body && (
              <div className="whitespace-pre-wrap text-[16px] font-light leading-[1.85] text-[#222] lg:text-[clamp(14.5px,0.86vw,15px)]">
                <Linkified text={post.body} />
              </div>
            )}
          </div>
        )}

        {files.length > 0 && (
          <div className="border-t border-line px-1 py-5 lg:px-3">
            <p className="mb-2 text-[14px] font-semibold">첨부파일</p>
            <ul className="space-y-1.5">
              {files.map((f) => (
                <li key={f.url}>
                  <a href={f.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[14.5px] text-navy hover:underline">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M7 2v8M4 7l3 3 3-3M2 12h10" /></svg>
                    {f.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <div className="flex items-center justify-between border-t border-[#333] pt-5">
        <Link href={path} className="btn btn-line">목록</Link>
        {canEdit && (
          <div className="flex gap-2">
            <Link href={`${path}/${post.id}/edit`} className="btn btn-line">수정</Link>
            <form action={deletePostAction}>
              <input type="hidden" name="id" value={post.id} />
              <ConfirmButton message="게시글을 삭제하시겠습니까? 삭제 후에는 되돌릴 수 없습니다." className="btn btn-danger">삭제</ConfirmButton>
            </form>
          </div>
        )}
      </div>

      {board.comments && (
        <section className="mt-12" aria-label="댓글">
          <h2 className="text-[18px] font-semibold">
            댓글 <span className="text-navy">{comments.length}</span>
          </h2>
          <ul className="mt-3 border-t border-line">
            {comments.map((c) => (
              <li key={c.id} className="border-b border-line py-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[14.5px]">
                    <strong className="font-semibold">{c.author_name}</strong>
                    <span className="ml-2.5 text-[13px] font-light text-[#999]">{fmtDate(c.created_at)}</span>
                  </p>
                  {(isAdmin(user) || (user && c.author_id === user.id)) && (
                    <form action={deleteCommentAction}>
                      <input type="hidden" name="id" value={c.id} />
                      <ConfirmButton message="댓글을 삭제하시겠습니까?" className="text-[13px] text-[#999] hover:text-[#c0362c]">삭제</ConfirmButton>
                    </form>
                  )}
                </div>
                <p className="mt-1.5 whitespace-pre-wrap text-[15px] font-light leading-[1.7] text-[#333]">{c.body}</p>
              </li>
            ))}
          </ul>
          {isStaff(user) ? (
            <CommentForm postId={post.id} />
          ) : (
            <p className="mt-4 rounded bg-pale px-4 py-4 text-center text-[14.5px] font-light text-body">
              댓글은 관리자·연구소 구성원 로그인 후 작성할 수 있습니다.{" "}
              {!user && <Link href={`/login?next=${encodeURIComponent(`${path}/${post.id}`)}`} className="font-medium text-navy underline">로그인</Link>}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
