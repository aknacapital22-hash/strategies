"use server";

import { notFound, redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { activatePlan, adminCreateUser, adminDeleteRequest, adminDeleteUser, adminSetExpiry, adminSetPassword, adminUpdateUser, decideRequest, hashPassword, setSubscription } from "@/lib/auth/store";
import { isPlan } from "@/lib/pricing";
import { EMAIL_RE, getAdmin, normalizePhone, passwordProblem } from "@/lib/auth/session";

const str = (fd: FormData, k: string) => (typeof fd.get(k) === "string" ? (fd.get(k) as string) : "");

// Every admin action re-checks the role on the server, so a hand-made request from a normal account does nothing.
async function admin() {
  const a = await getAdmin();
  if (!a) notFound();
  return a;
}

export async function approveRequest(fd: FormData) {
  const a = await admin();
  await decideRequest(str(fd, "id"), true, a.id);
  revalidatePath("/", "layout");
}

export async function rejectRequest(fd: FormData) {
  const a = await admin();
  await decideRequest(str(fd, "id"), false, a.id, str(fd, "note").trim() || undefined);
  revalidatePath("/", "layout");
}

/** Switches a plan on for someone who has not asked for it. The page then reports what happened. */
export async function activateSubscription(fd: FormData) {
  const a = await admin();
  const userId = str(fd, "userId");
  const slug = str(fd, "slug");
  const plan = str(fd, "plan");
  const result = isPlan(plan) ? await activatePlan(userId, slug, plan, a.id, str(fd, "amount").trim(), str(fd, "utr").trim() || undefined) : "invalid";
  revalidatePath("/", "layout");
  const tab = str(fd, "tab") === "subscribers" ? "subscribers" : "others"; // only ever one of the two
  const next = new URLSearchParams({ tab, result, user: userId, basket: slug });
  const q = str(fd, "q").slice(0, 60);
  if (q) next.set("q", q);
  redirect(`/admin?${next}`);
}

export async function revokeSubscription(fd: FormData) {
  await admin();
  await setSubscription(str(fd, "userId"), str(fd, "slug"), false);
  revalidatePath("/", "layout");
}

// ---- clients: create, edit, delete. Each one ends by redirecting back with a short result code the page explains.

const back = (tab: string, result: string, fd: FormData, extra: Record<string, string> = {}) => {
  const next = new URLSearchParams({ tab: ["subscribers", "others"].includes(tab) ? tab : "others", result, ...extra });
  const q = str(fd, "q").slice(0, 60);
  if (q && !next.has("q")) next.set("q", q);
  redirect(`/admin?${next}`);
};

/** The fields shared by "add client" and "edit client", checked the same way as sign-up. */
function clientFields(fd: FormData) {
  const name = str(fd, "name").trim();
  const email = str(fd, "email").trim().toLowerCase();
  const rawPhone = str(fd, "phone").trim();
  const phone = rawPhone ? normalizePhone(rawPhone) : "";
  if (name.length < 2 || name.length > 60 || !EMAIL_RE.test(email) || phone === null) return null;
  return { name, email, phone };
}

export async function createClient(fd: FormData) {
  await admin();
  const f = clientFields(fd);
  const password = str(fd, "password");
  if (!f || passwordProblem(password)) return back("others", "client-invalid", fd);
  const { salt, hash } = hashPassword(password);
  const r = await adminCreateUser(f.name, f.email, f.phone, salt, hash);
  revalidatePath("/", "layout");
  back("others", r === "ok" ? "client-added" : r === "invalid" ? "client-invalid" : `client-${r}`, fd, r === "ok" ? { q: f.email } : {});
}

export async function updateClient(fd: FormData) {
  await admin();
  const f = clientFields(fd);
  const tab = str(fd, "tab");
  if (!f) return back(tab, "client-invalid", fd);
  const r = await adminUpdateUser(str(fd, "userId"), f.name, f.email, f.phone);
  // A new password is optional on the same form: left empty, the old one stays.
  const password = str(fd, "password");
  if (r === "ok" && password) {
    if (passwordProblem(password)) return back(tab, "client-password", fd);
    const { salt, hash } = hashPassword(password);
    await adminSetPassword(str(fd, "userId"), salt, hash);
  }
  revalidatePath("/", "layout");
  back(tab, r === "ok" ? "client-saved" : r === "invalid" ? "client-invalid" : `client-${r}`, fd);
}

export async function deleteClient(fd: FormData) {
  await admin();
  const ok = await adminDeleteUser(str(fd, "userId"));
  revalidatePath("/", "layout");
  back(str(fd, "tab"), ok ? "client-deleted" : "client-invalid", fd);
}

export async function changeExpiry(fd: FormData) {
  await admin();
  const ok = await adminSetExpiry(str(fd, "userId"), str(fd, "slug"), str(fd, "day"));
  revalidatePath("/", "layout");
  back("subscribers", ok ? "expiry-saved" : "expiry-invalid", fd);
}

export async function deleteRequest(fd: FormData) {
  await admin();
  await adminDeleteRequest(str(fd, "id"));
  revalidatePath("/", "layout");
}
