import crypto from "node:crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { activeSubs, authSecret, findById } from "./store";
import { HINT_COOKIE } from "../viewerHint";
import { withAllAccess } from "../subscription";
import { ALL_ACCESS } from "../pricing";
import strategies from "../strategies.json";

const BASKETS = (strategies as { slug: string }[]).map((s) => s.slug);

// Renamed from akna_session when the hint cookie arrived, so every signed-in person gets both on their next log-in.
export const COOKIE = "akna_sid";
const TTL = 60 * 60 * 24 * 7; // 7 days
const ADMIN_UNTIL = "9999-12-31T00:00:00.000Z"; // "never ends" for admin access

/** `subs` and `subExp` are what is open (All Access included). `paidBaskets` are the baskets with a plan of their own. */
export type PublicUser = { id: string; name: string; email: string; subs: string[]; subExp: Record<string, string>; allAccessUntil?: string; paidBaskets: string[]; role: "admin" | "user"; phone: string };

const mac = (body: string) => crypto.createHmac("sha256", authSecret()).update(body).digest("base64url");

/** Ties a session to the password it was made with, so changing the password signs out every other session. */
const pwTag = (hash: string) => mac(`pw:${hash}`).slice(0, 16);

function makeToken(uid: string, hash: string) {
  const body = Buffer.from(JSON.stringify({ uid, pv: pwTag(hash), exp: Math.floor(Date.now() / 1000) + TTL })).toString("base64url");
  return `${body}.${mac(body)}`;
}

function readToken(t: string | undefined): { uid: string; pv: string } | null {
  if (!t) return null;
  const [body, sig] = t.split(".");
  if (!body || !sig) return null;
  const a = Buffer.from(sig);
  const b = Buffer.from(mac(body));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const { uid, pv, exp } = JSON.parse(Buffer.from(body, "base64url").toString());
    return typeof uid === "string" && typeof pv === "string" && exp > Date.now() / 1000 ? { uid, pv } : null;
  } catch {
    return null;
  }
}

/** The signed-in user, or null. Reads the request's cookies, so call it inside a <Suspense> boundary. */
export const getUser = cache(async (): Promise<PublicUser | null> => {
  const token = (await cookies()).get(COOKIE)?.value;
  await connection(); // the expiry check reads the clock, so this must run at request time, never in a prerender
  const t = readToken(token);
  const u = t ? await findById(t.uid) : null;
  if (!u || t?.pv !== pwTag(u.hash)) return null; // the password changed since this session began
  // Admins have every basket open for good. Nothing is stored for this: it is decided here, on every request.
  if (u.role === "admin") {
    const subExp = Object.fromEntries([...BASKETS, ALL_ACCESS].map((s) => [s, ADMIN_UNTIL]));
    return { id: u.id, name: u.name, email: u.email, subs: [...BASKETS, ALL_ACCESS], subExp, allAccessUntil: ADMIN_UNTIL, paidBaskets: BASKETS, role: "admin", phone: u.phone ?? "" };
  }
  const own = activeSubs(u);
  return { id: u.id, name: u.name, email: u.email, ...withAllAccess(own, u.subExp ?? {}, BASKETS), paidBaskets: own.filter((s) => s !== ALL_ACCESS), role: "user", phone: u.phone ?? "" };
});

export async function startSession(uid: string) {
  const u = await findById(uid);
  if (!u) throw new Error("startSession: no such user");
  const jar = await cookies();
  const options = {
    sameSite: "lax" as const,
    secure: process.env.AUTH_SECURE_COOKIES === "1", // set to 1 when served over https
    path: "/",
    maxAge: TTL,
  };
  jar.set(COOKIE, makeToken(uid, u.hash), { ...options, httpOnly: true });
  // What the header shows. The browser can read it, so showing it needs no server call. It grants nothing.
  jar.set(HINT_COOKIE, JSON.stringify([u?.name.split(" ")[0] ?? "", u?.role === "admin" ? 1 : 0, Date.now()]), options);
}

export async function endSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
  jar.delete(HINT_COOKIE);
}

/** Only same-site relative paths, so a login link can never bounce someone to another site. */
export function safeNext(n: unknown): string | null {
  return typeof n === "string" && n.startsWith("/") && !n.startsWith("//") && !n.includes("\\") ? n : null;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const passwordProblem = (p: string) =>
  p.length < 8 ? "Use at least 8 characters." : !/[A-Za-z]/.test(p) || !/\d/.test(p) ? "Include at least one letter and one number." : null;

/** For admin pages and actions: the signed-in admin, or null. */
export async function getAdmin(): Promise<PublicUser | null> {
  const u = await getUser();
  return u?.role === "admin" ? u : null;
}

/**
 * Indian mobile numbers: 10 digits starting 6 to 9. Accepts spaces, dashes, "+91", "91" or a leading 0 and
 * returns the plain 10 digits, or null if it is not a valid number.
 */
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/[\s\-().]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  else if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9][0-9]{9}$/.test(d) ? d : null;
}
