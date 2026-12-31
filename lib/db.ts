import postgres from "postgres";

const url =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  "postgres://localhost:5432/ax_homepage";

const isLocal = /localhost|127\.0\.0\.1/.test(url);

declare global {
  var __sql: ReturnType<typeof postgres> | undefined;
}

export const sql =
  globalThis.__sql ??
  postgres(url, {
    ssl: isLocal ? false : "require",
    max: isLocal ? 5 : 3,
    idle_timeout: 20,
    connect_timeout: 15,
    prepare: false,
    onnotice: () => {},
  });

if (process.env.NODE_ENV !== "production") globalThis.__sql = sql;

export const SCHEMA = `
create table if not exists users (
  id serial primary key,
  email text unique not null,
  password_hash text not null,
  name text not null,
  affiliation text not null default '',
  role text not null default 'visitor',
  created_at timestamptz not null default now()
);
create table if not exists members (
  id serial primary key,
  slug text unique not null,
  kind text not null default 'researcher',
  name_ko text not null,
  name_en text not null default '',
  position text not null default '',
  division text not null default '',
  summary text not null default '',
  email text not null default '',
  photo_url text not null default '',
  career jsonb not null default '[]',
  education jsonb not null default '[]',
  interests jsonb not null default '[]',
  papers jsonb not null default '[]',
  conferences jsonb not null default '[]',
  awards jsonb not null default '[]',
  sort int not null default 0,
  created_at timestamptz not null default now()
);
-- papers: 국외 발표논문(또는 구분 없는 논문 목록), papers_kr: 국내 발표논문
alter table members add column if not exists papers_kr jsonb not null default '[]';
create table if not exists posts (
  id serial primary key,
  board text not null,
  category text not null default '',
  title text not null,
  body text not null default '',
  meta jsonb not null default '{}',
  thumbnail_url text not null default '',
  attachments jsonb not null default '[]',
  author_id int references users(id) on delete set null,
  author_name text not null default '',
  views int not null default 0,
  sort int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists posts_board_idx on posts (board, created_at desc);
create table if not exists comments (
  id serial primary key,
  post_id int not null references posts(id) on delete cascade,
  author_id int references users(id) on delete set null,
  author_name text not null default '',
  body text not null,
  created_at timestamptz not null default now()
);
create index if not exists comments_post_idx on comments (post_id, created_at);
create table if not exists inquiries (
  id serial primary key,
  name text not null,
  affiliation text not null default '',
  phone text not null default '',
  email text not null default '',
  body text not null default '',
  attachments jsonb not null default '[]',
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
`;
