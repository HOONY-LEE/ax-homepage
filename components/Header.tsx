"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV } from "@/lib/boards";
import { logoutAction } from "@/lib/actions";

type HeaderUser = { name: string; role: string } | null;

function sectionOf(pathname: string) {
  if (pathname.startsWith("/about")) return "About";
  if (pathname.startsWith("/members")) return "Members";
  if (pathname.startsWith("/research")) return "Research";
  if (pathname.startsWith("/news")) return "News";
  if (pathname.startsWith("/contact")) return "Contact";
  return "";
}

export default function Header({ user }: { user: HeaderUser }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const current = sectionOf(pathname);

  const [open, setOpen] = useState(false); // 데스크톱 세부 메뉴
  const [hovered, setHovered] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false); // 모바일 메뉴
  const [acc, setAcc] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setDrawer(false);
    setHovered("");
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = !isHome || scrolled || open || drawer;
  const active = hovered || current;

  return (
    <>
      {!isHome && <div style={{ height: "var(--header-h)" }} aria-hidden />}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
          solid ? "bg-white text-ink" : "bg-transparent text-white"
        }`}
        onMouseLeave={() => {
          setOpen(false);
          setHovered("");
        }}
      >
        <div
          className={`relative z-10 border-b ${solid ? "border-line" : "border-white/45"}`}
          style={{ height: "var(--header-h)" }}
        >
          <div className="wrap flex h-full items-center justify-between">
            <Link href="/" aria-label="AX경영전략연구소 홈" className="relative block shrink-0">
              <Image
                src={solid ? "/img/logo-color.png" : "/img/logo-white.png"}
                alt="지속가능연구소 AX경영전략연구소"
                width={1626}
                height={344}
                priority
                className="h-[34px] w-auto lg:h-[clamp(38px,2.75vw,52px)]"
              />
            </Link>

            {/* 데스크톱 내비게이션 */}
            <nav className="hidden h-full items-center lg:flex" aria-label="주 메뉴">
              <ul className="flex h-full">
                {NAV.map((m) => (
                  <li
                    key={m.label}
                    className="relative h-full w-[clamp(104px,8.2vw,158px)]"
                    onMouseEnter={() => {
                      setOpen(true);
                      setHovered(m.label);
                    }}
                  >
                    <Link
                      href={m.href}
                      onFocus={() => {
                        setOpen(true);
                        setHovered(m.label);
                      }}
                      className={`relative flex h-full items-center justify-center text-[clamp(16px,0.94vw,17px)] transition-colors ${
                        solid && active === m.label ? "font-bold text-navy" : "font-normal"
                      }`}
                    >
                      {m.label}
                      <span
                        className={`absolute inset-x-[10%] -bottom-px h-[3px] bg-navy transition-opacity ${
                          solid && active === m.label ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    </Link>
                    <ul
                      className={`absolute left-0 top-full w-full pt-[clamp(18px,1.6vw,30px)] text-center transition-opacity duration-200 ${
                        open ? "visible opacity-100" : "invisible opacity-0"
                      }`}
                    >
                      {m.items.map((s) => (
                        <li key={s.href}>
                          <Link
                            href={s.href}
                            className="block py-[clamp(7px,0.6vw,12px)] text-[clamp(14px,0.78vw,14px)] text-[#333] hover:font-semibold hover:text-navy"
                          >
                            {s.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <div className="ml-[clamp(8px,1.4vw,28px)] flex items-center gap-2">
                {user ? (
                  <>
                    <Link
                      href={user.role === "admin" ? "/admin" : "/mypage"}
                      className={`rounded px-3 py-2 text-[14px] font-medium ${
                        solid ? "text-navy hover:bg-pale" : "text-white hover:bg-white/15"
                      }`}
                    >
                      {user.role === "admin" ? "관리자" : `${user.name}님`}
                    </Link>
                    <form action={logoutAction}>
                      <button
                        className={`rounded px-4 py-2 text-[14px] transition-colors ${
                          solid
                            ? "border border-[#cfd6de] text-[#333] hover:border-navy hover:text-navy"
                            : "bg-white/25 text-white hover:bg-white/35"
                        }`}
                      >
                        Logout
                      </button>
                    </form>
                  </>
                ) : (
                  <Link
                    href="/login"
                    className={`rounded px-[clamp(16px,1.3vw,26px)] py-[clamp(7px,0.5vw,10px)] text-[clamp(13px,0.7vw,13px)] transition-colors ${
                      solid
                        ? "border border-[#cfd6de] text-[#333] hover:border-navy hover:text-navy"
                        : "bg-white/25 text-white backdrop-blur-sm hover:bg-white/35"
                    }`}
                  >
                    Login
                  </Link>
                )}
              </div>
            </nav>

            {/* 모바일 메뉴 버튼 */}
            <button
              type="button"
              className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-label={drawer ? "메뉴 닫기" : "메뉴 열기"}
              aria-expanded={drawer}
              onClick={() => setDrawer((v) => !v)}
            >
              <span className="relative block h-[16px] w-[24px]">
                <span
                  className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-200 ${
                    drawer ? "top-[7px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-[2px] w-full bg-current transition-opacity duration-200 ${
                    drawer ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-full bg-current transition-all duration-200 ${
                    drawer ? "top-[7px] -rotate-45" : "top-[14px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* 데스크톱 세부 메뉴 패널 */}
        <div
          className={`absolute inset-x-0 top-full hidden overflow-hidden border-b border-line bg-white shadow-[0_16px_30px_-18px_rgba(7,52,107,0.25)] transition-all duration-200 lg:block ${
            open ? "visible opacity-100" : "invisible opacity-0"
          }`}
          style={{ height: "clamp(210px, 16.6vw, 320px)" }}
          aria-hidden
        >
          <div className="wrap relative h-full">
            <Image
              src="/img/menu-sustainable.png"
              alt=""
              width={1497}
              height={207}
              className="absolute bottom-[clamp(18px,1.6vw,32px)] left-5 w-[clamp(300px,37vw,720px)] select-none md:left-10 xl:left-0"
            />
          </div>
        </div>
      </header>

      {/* 모바일 드로어 */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 overflow-y-auto bg-white transition-all duration-300 lg:hidden ${
          drawer ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
        style={{ top: "var(--header-h)" }}
      >
        <nav className="px-5 pb-10 pt-2" aria-label="모바일 메뉴">
          <ul>
            {NAV.map((m) => {
              const on = acc === m.label || (!acc && current === m.label);
              return (
                <li key={m.label} className="border-b border-[#eceff2]">
                  <button
                    type="button"
                    className={`flex w-full items-center justify-between py-[18px] text-left text-[19px] ${
                      on ? "font-bold text-navy" : "font-medium"
                    }`}
                    aria-expanded={on}
                    onClick={() => setAcc(on ? "none" : m.label)}
                  >
                    {m.label}
                    <svg width="14" height="14" viewBox="0 0 14 14" className={`transition-transform ${on ? "rotate-180" : ""}`}>
                      <path d="M2 4.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                  </button>
                  <ul className={`grid overflow-hidden transition-all ${on ? "pb-3" : "h-0"}`}>
                    {m.items.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          onClick={() => setDrawer(false)}
                          className={`block rounded px-3 py-[11px] text-[16px] ${
                            pathname === s.href ? "bg-pale font-semibold text-navy" : "text-[#444]"
                          }`}
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <div className="mt-7 flex gap-2">
            {user ? (
              <>
                <Link href={user.role === "admin" ? "/admin" : "/mypage"} className="btn btn-sky flex-1">
                  {user.role === "admin" ? "관리자 페이지" : `${user.name}님`}
                </Link>
                <form action={logoutAction} className="flex-1">
                  <button className="btn btn-line w-full">로그아웃</button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-navy flex-1">
                  로그인
                </Link>
                <Link href="/signup" className="btn btn-line flex-1">
                  회원가입
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
