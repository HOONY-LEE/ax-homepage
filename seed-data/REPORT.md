# jlab.imweb.me scrape report (2026-12-18)

Source: https://jlab.imweb.me ("Jay's Marketing Lab", 숭실대학교 유재원교수 마케팅 연구실). Fetched anonymously with curl.
Scripts + raw HTML: `/private/tmp/claude-501/s/466251228628/scratchpad/scrape/` (`build.py` regenerates everything from `raw/`).

## Counts

| File | Content |
|---|---|
| `members.json` | 28 people in nav order: 1 Professor, 22 Member (Ph.D), 5 Member (MS). **Only 3 profiles are public** (`jaewonyoo`, `hoyounglee`, `taerimkim`); the other 25 redirect to login (`"gated": true`, content arrays empty). |
| `publications.json` | 76 posts (8 list pages, every detail page fetched). 39 Domestic Journal / 37 International Journal. Newest first (board order). |
| `conferences.json` | 10 international, 9 domestic (static table on /Academic-conference, not a board). |
| `gallery.json` | 8 photos — from the **home page** gallery widget (originals, 160KB–1.6MB). No titles/dates on the source. |
| `boards.json` | /notice: 1 post. /column: public but empty ("게시물이 없습니다"). 5 others gated. |
| `site.json` | contact, inquiry form (7 fields + full privacy terms), about, home text, menu tree. |
| `images/members/` | 10 files (3 people). `images/gallery/` 8 files. `images/home-hero.jpg` = a section background (generic stock photo: coffee cup/newspaper), not lab-specific. |

## Gated (login required — redirect to /login)

- Member profiles: all except the 3 above. Group landing pages `/profile-doctor`, `/60` (MS), `/80` just redirect to a (gated) member page.
- `/lab-freeboard`, `/lab-gallery`, `/lab-article`, `/study-summary`, `/lab-referenceroom`, `/lab-request`
- `/lecture-room`, `/Undergraduate-course`, `/graduate-course`
- `/Community` itself is public but only shows a "J-Lab researchers only" notice (text in `site.json.community`).

## Empty

- `/field-of-research`: page exists, no content widgets (only the sub-menu) → `fieldOfResearch` is `""`.
- `/column`: empty board.
- `/contactus`: only the inquiry form; no address/phone/map. `contact.address` comes from the site footer; `contact.email` is the professor's profile e-mail (not printed on the contact page); `tel` is null (none anywhere on the site).

## Members — notes

- Old site organisation: nav menu "Member Profile" → Professor / Member (Ph.D) / Member (MS); one page per person. No alumni group, no list page with cards. `group` is the raw nav label; `navLabel` is the raw name label (e.g. `Shin.Ho-sung`).
- Extra fields beyond the requested schema: `gated`, `navLabel`, `photosExtra`, `headerLineRaw`, and for gated members `nameKoInferred`.
- Gated members: `nameEn` is derived from the nav label ("Family.Given" → "Given Family"); `nameKo` is null. `nameKoInferred` is my romanisation guess, kept **only when that exact Korean name appears elsewhere on the public site** (publication co-authors / post authors) — 15 of 25 matched; treat as unverified. The rest are null.
- `Shin.Jin-Ho` has no `/profile-…` URL (page is `/80`); slug `jinhoshin` was made up. `Kim-Bong-seok` label uses a hyphen on the source (typo). `Kim.Yong-gyeum` label vs URL `younggyeumkim` disagree in spelling.
- `summaryLine` is null for everyone: the old pages show only "이름 직함 Title English-Name" + e-mail, no affiliation line. (First `education` entry is the natural substitute.)
- `titleRaw` = Korean title + English title as shown ("교수 / Professor.", "박사 / Ph.D").
- Photos: each public profile has a small gallery (3–4 images); `photo` = first in page order, the rest in `photosExtra`. For the professor the first is an event photo; **`jaewonyoo-4.jpg` is the studio headshot**. `hoyounglee.jpg` and `taerimkim.jpg` are portraits.
- Dates are split out only when the item starts with `YYYY. MM.`; items starting with a bare year (e.g. "2019 서초구청장 표창") keep `date: null` with the year left in `text`.
- Professor page has "…전체 리스트 바로가기" link lines under papers/conferences → stored in `other.links`, not in the lists. Professor's `대외봉사활동` section is in `other`. His profile lists only 10 selected papers / 3 conferences; full lists are `publications.json` / `conferences.json`.
- 김태림 has no e-mail on the page. Typos on the source are kept verbatim (e.g. 이호영's first paper "…영구 … 중심을").

## Publications — notes

- Fields parsed from the label rows of the post table (`Article reference` / `Keywords` / `Abstract`). Extra fields: `author` (poster), `datePublished` (ISO), `pinnedNotice`, `attachments` (none anywhere).
- Empty at source (not parse errors): reference missing for idx 532445; keywords missing for 8 posts (1158240, 1158239, 1158205, 1158136, 1158125, 1158102, 531999, 531993); abstract missing for 3 (1158240, 1158239, 1158136).
- Only 35 of the 76 posts have the `[YYYY Journal]` title prefix; older posts have a plain title — take year/journal from `reference`.
- imweb truncates titles at 120 chars: 3 older posts have cut-off titles (use `reference` for the full title).
- Duplicates on the source: older (2018-02) and re-uploaded (2018-09) posts overlap for several papers (e.g. 531999 vs 1158125 carry the same reference/abstract under different titles; 532006/1158136, 532014/1158139, 531995/1158104, 516626/1158099 …). Not deduplicated — needs a human decision.
- `date` is the post upload date, not the publication year.
- A few "Domestic Journal" posts are actually conference proceedings (한몽경상학회 학술대회) or an English-titled paper in a Korean journal; categories kept as shown.

## Other

- Privacy terms text is imweb's default template and still contains placeholder markers (`*수정필요*`, `OOOO년 OO월 OO일`, shop/delivery clauses) — kept verbatim; should be rewritten for the new site rather than reused.
- Inquiry form: 이름*, 소속/직책, 연락처* (3-part phone), E-mail*, 내용*, 첨부파일, 개인정보 동의* (checkbox "개인정보 수집 및 이용에 동의합니다."), submit button "작성".
- Home page = hero ("J-Lab Homepage"), About text (same as /aboutus), 8-photo gallery, latest-publications widget.
