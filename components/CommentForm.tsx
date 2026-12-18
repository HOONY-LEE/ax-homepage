"use client";

import { useActionState, useEffect, useRef } from "react";
import { addCommentAction } from "@/lib/actions";
import SubmitButton from "./SubmitButton";

export default function CommentForm({ postId }: { postId: number }) {
  const [state, action] = useActionState(addCommentAction, null);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state?.ok) ref.current?.reset();
  }, [state]);
  return (
    <form ref={ref} action={action} className="mt-5">
      <input type="hidden" name="post_id" value={postId} />
      <label htmlFor="comment-body" className="sr-only">댓글 내용</label>
      <textarea id="comment-body" name="body" rows={3} required maxLength={2000} className="input" placeholder="댓글을 입력해 주세요." />
      {state?.error && <p className="mt-2 text-[14px] text-[#b42318]" role="alert">{state.error}</p>}
      <div className="mt-2 flex justify-end">
        <SubmitButton className="btn btn-navy btn-sm" pendingText="등록 중…">댓글 등록</SubmitButton>
      </div>
    </form>
  );
}
