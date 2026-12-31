"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sql } from "./db";
import { createSession, destroySession, getUser, isAdmin, isStaff } from "./auth";
import { DIVISIONS, getBoardByKey, boardPath } from "./boards";

export type FormState = { error?: string; ok?: boolean; message?: string } | null;

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();

function safeNext(next: string) {
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

type FileRef = { name: string; url: string };
function parseFiles(raw: string): FileRef[] {
  try {
    const arr = JSON.parse(raw || "[]");
    if (!Array.isArray(arr)) return [];
    return arr
      .filter((f) => f && typeof f.url === "string" && /^https:\/\//.test(f.url))
      .slice(0, 10)
      .map((f) => ({ name: String(f.name ?? "첨부파일").slice(0, 200), url: f.url }));
  } catch {
    return [];
  }
}
function safeUrl(u: string) {
  return /^https:\/\//.test(u) || u.startsWith("/") ? u : "";
}

/* ───────────── 인증 ───────────── */

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email").toLowerCase();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "이메일과 비밀번호를 입력해 주세요." };
  const rows = await sql`select id, password_hash from users where email = ${email}`;
  const user = rows[0];
  if (!user || !(await bcrypt.compare(password, user.password_hash)))
    return { error: "이메일 또는 비밀번호가 올바르지 않습니다." };
  await createSession(user.id);
  redirect(safeNext(str(fd, "next") || "/"));
}

export async function signupAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = str(fd, "email").toLowerCase();
  const name = str(fd, "name");
  const affiliation = str(fd, "affiliation");
  const password = String(fd.get("password") ?? "");
  const password2 = String(fd.get("password2") ?? "");
  if (!name || !email || !password) return { error: "필수 항목을 모두 입력해 주세요." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "이메일 형식이 올바르지 않습니다." };
  if (password.length < 8) return { error: "비밀번호는 8자 이상이어야 합니다." };
  if (password !== password2) return { error: "비밀번호 확인이 일치하지 않습니다." };
  if (fd.get("agree") !== "on") return { error: "개인정보 수집 및 이용에 동의해 주세요." };
  const exists = await sql`select 1 from users where email = ${email}`;
  if (exists.length) return { error: "이미 가입된 이메일입니다." };
  const hash = await bcrypt.hash(password, 10);
  const rows = await sql`
    insert into users (email, password_hash, name, affiliation, role)
    values (${email}, ${hash}, ${name.slice(0, 50)}, ${affiliation.slice(0, 100)}, 'visitor')
    returning id`;
  await createSession(rows[0].id);
  redirect("/mypage?welcome=1");
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

export async function changePasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getUser();
  if (!user) return { error: "로그인이 필요합니다." };
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("password") ?? "");
  if (next.length < 8) return { error: "새 비밀번호는 8자 이상이어야 합니다." };
  if (next !== String(fd.get("password2") ?? "")) return { error: "비밀번호 확인이 일치하지 않습니다." };
  const rows = await sql`select password_hash from users where id = ${user.id}`;
  if (!rows[0] || !(await bcrypt.compare(current, rows[0].password_hash)))
    return { error: "현재 비밀번호가 올바르지 않습니다." };
  await sql`update users set password_hash = ${await bcrypt.hash(next, 10)} where id = ${user.id}`;
  return { ok: true, message: "비밀번호가 변경되었습니다." };
}

/* ───────────── 게시판 ───────────── */

export async function savePostAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getUser();
  if (!isStaff(user)) return { error: "글을 등록할 권한이 없습니다." };
  const board = getBoardByKey(str(fd, "board"));
  if (!board) return { error: "게시판을 찾을 수 없습니다." };
  const id = Number(fd.get("id") || 0);
  const title = str(fd, "title");
  if (!title) return { error: board.layout === "grouped" ? "내용을 입력해 주세요." : "제목을 입력해 주세요." };
  let category = str(fd, "category");
  if (board.categories && !board.categories.includes(category)) category = board.categories[0];
  if (!board.categories) category = "";
  const body = String(fd.get("body") ?? "").trim();
  const meta =
    board.key === "publications"
      ? { reference: str(fd, "reference"), keywords: str(fd, "keywords"), abstract: String(fd.get("abstract") ?? "").trim() }
      : {};
  const thumbnail = safeUrl(str(fd, "thumbnail_url"));
  const attachments = parseFiles(str(fd, "attachments"));
  if (board.layout === "gallery" && !thumbnail) return { error: "갤러리 이미지를 등록해 주세요." };

  let postId = id;
  if (id) {
    const rows = await sql`select author_id, board from posts where id = ${id}`;
    const post = rows[0];
    if (!post || post.board !== board.key) return { error: "게시글을 찾을 수 없습니다." };
    if (!isAdmin(user) && post.author_id !== user!.id) return { error: "수정 권한이 없습니다." };
    await sql`
      update posts set title = ${title}, category = ${category}, body = ${body},
        meta = ${sql.json(meta)}, thumbnail_url = ${thumbnail}, attachments = ${sql.json(attachments)}
      where id = ${id}`;
  } else {
    const rows = await sql`
      insert into posts (board, category, title, body, meta, thumbnail_url, attachments, author_id, author_name)
      values (${board.key}, ${category}, ${title}, ${body}, ${sql.json(meta)}, ${thumbnail},
        ${sql.json(attachments)}, ${user!.id}, ${user!.name})
      returning id`;
    postId = rows[0].id;
  }
  revalidatePath("/", "layout");
  redirect(board.layout === "grouped" ? boardPath(board) : `${boardPath(board)}/${postId}`);
}

export async function deletePostAction(fd: FormData) {
  const user = await getUser();
  const id = Number(fd.get("id"));
  const rows = await sql`select author_id, board from posts where id = ${id}`;
  const post = rows[0];
  if (!post || !isStaff(user)) return;
  if (!isAdmin(user) && post.author_id !== user!.id) return;
  await sql`delete from posts where id = ${id}`;
  const board = getBoardByKey(post.board);
  revalidatePath("/", "layout");
  redirect(board ? boardPath(board) : "/");
}

export async function addCommentAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getUser();
  if (!isStaff(user)) return { error: "댓글은 연구소 구성원만 작성할 수 있습니다." };
  const postId = Number(fd.get("post_id"));
  const body = String(fd.get("body") ?? "").trim();
  if (!body) return { error: "댓글 내용을 입력해 주세요." };
  const rows = await sql`select board from posts where id = ${postId}`;
  const board = rows[0] && getBoardByKey(rows[0].board);
  if (!board?.comments) return { error: "댓글을 작성할 수 없는 게시글입니다." };
  await sql`
    insert into comments (post_id, author_id, author_name, body)
    values (${postId}, ${user!.id}, ${user!.name}, ${body.slice(0, 2000)})`;
  revalidatePath(`${boardPath(board)}/${postId}`);
  return { ok: true };
}

export async function deleteCommentAction(fd: FormData) {
  const user = await getUser();
  if (!isStaff(user)) return;
  const id = Number(fd.get("id"));
  const rows = await sql`
    select c.author_id, c.post_id, p.board from comments c join posts p on p.id = c.post_id where c.id = ${id}`;
  const c = rows[0];
  if (!c || (!isAdmin(user) && c.author_id !== user!.id)) return;
  await sql`delete from comments where id = ${id}`;
  const board = getBoardByKey(c.board);
  if (board) revalidatePath(`${boardPath(board)}/${c.post_id}`);
}

/* ───────────── 문의 ───────────── */

export async function inquiryAction(_: FormState, fd: FormData): Promise<FormState> {
  if (str(fd, "website")) return { ok: true, message: "문의가 접수되었습니다." }; // honeypot
  const name = str(fd, "name");
  const phone = [str(fd, "phone1"), str(fd, "phone2"), str(fd, "phone3")].join("-");
  const email = str(fd, "email");
  const body = String(fd.get("body") ?? "").trim();
  if (!name) return { error: "이름을 입력해 주세요." };
  if (!/^\d{2,4}-\d{3,4}-\d{4}$/.test(phone)) return { error: "연락처를 정확히 입력해 주세요." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "이메일 형식이 올바르지 않습니다." };
  if (!body) return { error: "문의 내용을 입력해 주세요." };
  if (fd.get("agree") !== "on") return { error: "개인정보 수집 및 이용에 동의해 주세요." };
  await sql`
    insert into inquiries (name, affiliation, phone, email, body, attachments)
    values (${name.slice(0, 50)}, ${str(fd, "affiliation").slice(0, 100)}, ${phone}, ${email},
      ${body.slice(0, 5000)}, ${sql.json(parseFiles(str(fd, "attachments")).slice(0, 3))})`;
  return { ok: true, message: "문의가 정상적으로 접수되었습니다. 확인 후 연락드리겠습니다." };
}

/* ───────────── 관리자 ───────────── */

async function requireAdmin() {
  const user = await getUser();
  if (!isAdmin(user)) throw new Error("관리자 권한이 필요합니다.");
  return user!;
}

export async function setUserRoleAction(fd: FormData) {
  const admin = await requireAdmin();
  const id = Number(fd.get("id"));
  const role = str(fd, "role");
  if (!["admin", "member", "visitor"].includes(role) || id === admin.id) return;
  await sql`update users set role = ${role} where id = ${id}`;
  revalidatePath("/admin");
}

export async function deleteUserAction(fd: FormData) {
  const admin = await requireAdmin();
  const id = Number(fd.get("id"));
  if (id === admin.id) return;
  await sql`delete from users where id = ${id}`;
  revalidatePath("/admin");
}

const lines = (fd: FormData, k: string) =>
  String(fd.get(k) ?? "")
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);

/** "2014. 03. | 내용" 형식의 줄을 {date, text}로 변환 */
const dated = (fd: FormData, k: string) =>
  lines(fd, k).map((l) => {
    const i = l.indexOf("|");
    return i > 0 ? { date: l.slice(0, i).trim(), text: l.slice(i + 1).trim() } : { date: "", text: l };
  });

export async function saveMemberAction(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = Number(fd.get("id") || 0);
  const nameKo = str(fd, "name_ko");
  if (!nameKo) return { error: "이름을 입력해 주세요." };
  const division = DIVISIONS.includes(str(fd, "division")) ? str(fd, "division") : "";
  let slug = str(fd, "slug").toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (!slug) slug = `m${Date.now().toString(36)}`;
  const dup = await sql`select 1 from members where slug = ${slug} and id <> ${id}`;
  if (dup.length) return { error: "이미 사용 중인 주소(slug)입니다." };
  const v = {
    slug,
    name_ko: nameKo,
    name_en: str(fd, "name_en"),
    position: str(fd, "position"),
    division,
    summary: str(fd, "summary"),
    email: str(fd, "email"),
    photo_url: safeUrl(str(fd, "photo_url")),
    sort: Number(fd.get("sort") || 0),
  };
  const j = {
    career: sql.json(dated(fd, "career")),
    education: sql.json(dated(fd, "education")),
    interests: sql.json(lines(fd, "interests")),
    papers: sql.json(lines(fd, "papers")),
    papers_kr: sql.json(lines(fd, "papers_kr")),
    conferences: sql.json(lines(fd, "conferences")),
    awards: sql.json(dated(fd, "awards")),
  };
  if (id) {
    await sql`
      update members set ${sql(v)}, career = ${j.career}, education = ${j.education}, interests = ${j.interests},
        papers = ${j.papers}, papers_kr = ${j.papers_kr}, conferences = ${j.conferences}, awards = ${j.awards}
      where id = ${id}`;
  } else {
    await sql`
      insert into members (slug, kind, name_ko, name_en, position, division, summary, email, photo_url, sort,
        career, education, interests, papers, papers_kr, conferences, awards)
      values (${v.slug}, 'researcher', ${v.name_ko}, ${v.name_en}, ${v.position}, ${v.division}, ${v.summary},
        ${v.email}, ${v.photo_url}, ${v.sort}, ${j.career}, ${j.education}, ${j.interests}, ${j.papers},
        ${j.papers_kr}, ${j.conferences}, ${j.awards})`;
  }
  revalidatePath("/", "layout");
  redirect("/admin/members");
}

export async function setMemberDivisionAction(fd: FormData) {
  await requireAdmin();
  const division = DIVISIONS.includes(str(fd, "division")) ? str(fd, "division") : "";
  await sql`update members set division = ${division}, position = ${str(fd, "position")} where id = ${Number(fd.get("id"))}`;
  revalidatePath("/", "layout");
}

export async function deleteMemberAction(fd: FormData) {
  await requireAdmin();
  await sql`delete from members where id = ${Number(fd.get("id"))} and kind = 'researcher'`;
  revalidatePath("/", "layout");
}

export async function setInquiryHandledAction(fd: FormData) {
  await requireAdmin();
  await sql`update inquiries set handled = ${fd.get("handled") === "1"} where id = ${Number(fd.get("id"))}`;
  revalidatePath("/admin/inquiries");
}

export async function deleteInquiryAction(fd: FormData) {
  await requireAdmin();
  await sql`delete from inquiries where id = ${Number(fd.get("id"))}`;
  revalidatePath("/admin/inquiries");
}
