import "server-only";
import { sql } from "./db";

export type Dated = { date: string; text: string };
export type Member = {
  id: number;
  slug: string;
  kind: "professor" | "researcher";
  name_ko: string;
  name_en: string;
  position: string;
  division: string;
  summary: string;
  email: string;
  photo_url: string;
  career: Dated[];
  education: Dated[];
  interests: string[];
  /** 국외 발표논문 (국내 목록이 비어 있으면 구분 없는 논문 목록) */
  papers: string[];
  /** 국내 발표논문 */
  papers_kr: string[];
  conferences: string[];
  awards: Dated[];
  sort: number;
};

export type FileRef = { name: string; url: string };
export type Post = {
  id: number;
  board: string;
  category: string;
  title: string;
  body: string;
  meta: { reference?: string; keywords?: string; abstract?: string };
  thumbnail_url: string;
  attachments: FileRef[];
  author_id: number | null;
  author_name: string;
  views: number;
  created_at: Date;
  comment_count?: number;
};
export type Comment = {
  id: number;
  post_id: number;
  author_id: number | null;
  author_name: string;
  body: string;
  created_at: Date;
};

export async function getProfessor() {
  const rows = await sql<Member[]>`select * from members where kind = 'professor' order by sort, id limit 1`;
  return rows[0] ?? null;
}
export async function getResearchers(division?: string) {
  return division
    ? sql<Member[]>`select * from members where kind = 'researcher' and division = ${division} order by sort, id`
    : sql<Member[]>`select * from members where kind = 'researcher' order by sort, id`;
}
export async function getMemberBySlug(slug: string) {
  const rows = await sql<Member[]>`select * from members where slug = ${slug}`;
  return rows[0] ?? null;
}
export async function getMemberById(id: number) {
  const rows = await sql<Member[]>`select * from members where id = ${id}`;
  return rows[0] ?? null;
}

export async function listPosts(board: string, page: number, perPage: number, q?: string) {
  const offset = (page - 1) * perPage;
  const like = q ? `%${q.replace(/[%_\\]/g, "\\$&")}%` : null;
  const where = like
    ? sql`board = ${board} and (title ilike ${like} or body ilike ${like})`
    : sql`board = ${board}`;
  const [rows, count] = await Promise.all([
    sql<Post[]>`
      select p.*, (select count(*)::int from comments c where c.post_id = p.id) as comment_count
      from posts p where ${where}
      order by p.sort asc, p.created_at desc, p.id desc limit ${perPage} offset ${offset}`,
    sql`select count(*)::int as n from posts where ${where}`,
  ]);
  return { rows, total: count[0].n as number };
}

export async function latestPosts(board: string, limit: number) {
  return sql<Post[]>`
    select * from posts where board = ${board} order by sort asc, created_at desc, id desc limit ${limit}`;
}

export async function getPost(id: number, countView = false) {
  if (!Number.isInteger(id) || id <= 0) return null;
  const rows = countView
    ? await sql<Post[]>`update posts set views = views + 1 where id = ${id} returning *`
    : await sql<Post[]>`select * from posts where id = ${id}`;
  return rows[0] ?? null;
}

export async function getComments(postId: number) {
  return sql<Comment[]>`select * from comments where post_id = ${postId} order by created_at, id`;
}

export function fmtDate(d: Date | string, short = false) {
  const dt = new Date(d);
  const s = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(dt); // YYYY-MM-DD
  return short ? s.slice(2).replace(/-/g, ".") : s.replace(/-/g, ".");
}
