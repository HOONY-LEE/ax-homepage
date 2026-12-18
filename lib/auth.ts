import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { cache } from "react";
import { sql } from "./db";

export type Role = "admin" | "member" | "visitor";
export type SessionUser = { id: number; email: string; name: string; role: Role };

const COOKIE = "ax_session";
const MAX_AGE = 60 * 60 * 24 * 14;

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET 환경 변수가 설정되지 않았습니다.");
  return new TextEncoder().encode(s);
}

export async function createSession(userId: number) {
  const token = await new SignJWT({ uid: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

/** 현재 로그인 사용자. 권한은 매 요청마다 DB에서 다시 읽어 승인/회수가 즉시 반영된다. */
export const getUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    const uid = Number(payload.uid);
    if (!uid) return null;
    const rows = await sql<SessionUser[]>`
      select id, email, name, role from users where id = ${uid}`;
    return rows[0] ?? null;
  } catch {
    return null;
  }
});

export const isStaff = (u: SessionUser | null) =>
  !!u && (u.role === "admin" || u.role === "member");
export const isAdmin = (u: SessionUser | null) => !!u && u.role === "admin";

export const ROLE_LABEL: Record<Role, string> = {
  admin: "관리자",
  member: "연구소 구성원",
  visitor: "일반 방문자",
};
