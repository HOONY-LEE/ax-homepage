// 초기 데이터 등록: node --env-file=.env.local scripts/seed.mjs
// 스키마 생성 + 관리자 계정 + 기존 홈페이지(jlab.imweb.me)에서 이관한 데이터.
// 이미 데이터가 있는 테이블은 건드리지 않는다(재실행 안전). --reset 을 붙이면 연구진·게시글을 지우고 다시 넣는다.
import { readFileSync } from "node:fs";
import bcrypt from "bcryptjs";
import { sql, SCHEMA } from "../lib/db.ts";

const read = (f) => JSON.parse(readFileSync(new URL(`../seed-data/${f}`, import.meta.url), "utf8"));
const reset = process.argv.includes("--reset");

await sql.unsafe(SCHEMA);
console.log("✓ schema");

/* 관리자 */
const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
let adminId = null;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  const email = ADMIN_EMAIL.toLowerCase();
  const found = await sql`select id from users where email = ${email}`;
  if (found.length) {
    adminId = found[0].id;
    if (process.argv.includes("--reset-admin")) {
      await sql`update users set password_hash = ${await bcrypt.hash(ADMIN_PASSWORD, 10)}, role = 'admin' where id = ${adminId}`;
      console.log("✓ admin 비밀번호 재설정:", email);
    }
  }
  else {
    const rows = await sql`
      insert into users (email, password_hash, name, role)
      values (${email}, ${await bcrypt.hash(ADMIN_PASSWORD, 10)}, '관리자', 'admin') returning id`;
    adminId = rows[0].id;
    console.log("✓ admin 계정 생성:", email);
  }
}

if (reset) {
  await sql`delete from posts`;
  await sql`delete from members`;
}

/* 연구진 */
const [{ n: memberCount }] = await sql`select count(*)::int as n from members`;
if (memberCount === 0) {
  const src = read("members.json");
  const fix = (a) => (a ?? []).map((d) => ({ date: d.date ?? "", text: d.text }));
  // 시안(제작예시안)에 명시된 정보
  const design = {
    hoyounglee: { position: "수석연구원", summary: "숭실대학교 경영학 박사", photo: "/members/hoyounglee.jpg" },
    soralee: { position: "책임연구원", summary: "숭실대학교 경영학 박사", photo: "/members/soralee.jpg", nameKo: "이소라", nameEn: "So-Ra Lee", email: "leesora113@gmail.com" },
    taerimkim: { position: "연구원", summary: "숭실대학교 경영학 박사", photo: "/members/taerimkim.jpg" },
  };
  const rows = [];
  let i = 0;
  for (const m of src) {
    i += 10;
    const d = design[m.slug] ?? {};
    const prof = m.group === "Professor";
    rows.push({
      slug: m.slug,
      kind: prof ? "professor" : "researcher",
      name_ko: d.nameKo ?? m.nameKo ?? m.nameKoInferred ?? m.nameEn,
      name_en: d.nameEn ?? (m.nameKo || m.nameKoInferred ? m.nameEn : ""),
      position: prof ? "교수" : d.position ?? "연구원",
      division: "",
      summary: d.summary ?? "",
      email: d.email ?? m.email ?? "",
      photo_url: prof ? "/members/jaewonyoo.jpg" : d.photo ?? "",
      career: fix(m.career),
      education: fix(m.education),
      interests: prof ? ["서비스 마케팅", "세일즈 마케팅", "유통 및 관계 마케팅", "연구조사 및 방법론"] : m.interests ?? [],
      papers: m.papers ?? [],
      conferences: m.conferences ?? [],
      awards: fix(m.awards),
      // 프로필 내용이 있는 연구진을 앞에 배치
      sort: prof ? 0 : d.position ? { 수석연구원: 1, 책임연구원: 2 }[d.position] ?? 4 : 100 + i,
    });
  }
  // 시안에만 있는 연구진
  rows.push({
    slug: "jaeholee", kind: "researcher", name_ko: "이재호", name_en: "Jae-Ho Lee", position: "주임연구원", division: "",
    summary: "숭실대학교 경영학 석사", email: "ceo@concloud.co.kr", photo_url: "/members/jaeholee.jpg",
    career: [], education: [], interests: [], papers: [], conferences: [], awards: [], sort: 3,
  });
  for (const r of rows) {
    const { career, education, interests, papers, conferences, awards, ...v } = r;
    await sql`
      insert into members ${sql(v)}`;
    await sql`
      update members set career = ${sql.json(career)}, education = ${sql.json(education)}, interests = ${sql.json(interests)},
        papers = ${sql.json(papers)}, conferences = ${sql.json(conferences)}, awards = ${sql.json(awards)}
      where slug = ${v.slug}`;
  }
  console.log(`✓ members ${rows.length}`);
} else console.log(`- members 건너뜀 (${memberCount}건 존재)`);

// ── 교수 발표논문: 숭실대학교 교수 소개 페이지 기준 국외/국내 목록 (국내 목록이 비어 있을 때만 반영)
{
  const pp = read("professor-papers.json");
  const r = await sql`
    update members set papers = ${sql.json(pp.papers)}, papers_kr = ${sql.json(pp.papers_kr)}
    where kind = 'professor' and jsonb_array_length(papers_kr) = 0 returning id`;
  console.log(r.length ? `✓ 교수 발표논문 국외 ${pp.papers.length} / 국내 ${pp.papers_kr.length}` : "- 교수 발표논문 건너뜀 (이미 등록됨)");
}

/* 게시글 */
const [{ n: postCount }] = await sql`select count(*)::int as n from posts`;
if (postCount === 0) {
  const author = "관리자";
  const pubs = read("publications.json");
  for (const p of [...pubs].reverse()) {
    await sql`
      insert into posts (board, category, title, body, meta, author_id, author_name, created_at)
      values ('publications', ${p.category}, ${p.title}, '',
        ${sql.json({ reference: p.reference ?? "", keywords: p.keywords ?? "", abstract: p.abstract ?? "" })},
        ${adminId}, ${p.author || author}, ${p.datePublished ?? p.date})`;
  }
  console.log(`✓ publications ${pubs.length}`);

  const conf = read("conferences.json");
  let n = 0;
  const base = Date.parse("2018-02-17T00:00:00+09:00");
  for (const [cat, list] of [["국제학술대회발표", conf.international], ["국내학술대회발표", conf.domestic]]) {
    for (const [i, t] of [...list].reverse().entries()) {
      await sql`
        insert into posts (board, category, title, author_id, author_name, created_at)
        values ('conference', ${cat}, ${t}, ${adminId}, ${author}, ${new Date(base + i * 60000)})`;
      n++;
    }
  }
  console.log(`✓ conference ${n}`);

  const gallery = read("gallery.json");
  for (const [i, g] of [...gallery].reverse().entries()) {
    const no = String(gallery.length - i).padStart(2, "0");
    await sql`
      insert into posts (board, title, thumbnail_url, author_id, author_name, created_at)
      values ('gallery', ${g.title || `연구활동 사진 ${no}`}, ${`/gallery/${g.image.split("/").pop()}`}, ${adminId}, ${author},
        ${new Date(base + i * 60000)})`;
  }
  console.log(`✓ gallery ${gallery.length}`);
} else console.log(`- posts 건너뜀 (${postCount}건 존재)`);

await sql.end();
console.log("완료");
