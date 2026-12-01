"use server";

import { redirect } from "next/navigation";
import { createSession, deleteSession } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { verifyPassword } from "@/lib/password";

export type LoginState = { error?: string; email?: string } | undefined;

function safeRedirectTarget(value: FormDataEntryValue | null): string {
  const target = typeof value === "string" ? value : "";
  // Nur interne Pfade zulassen (kein "//evil.com")
  return target.startsWith("/") && !target.startsWith("//") ? target : "/";
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Bitte E-Mail und Passwort eingeben.", email };
  }

  let userId: number | undefined;
  try {
    const { rows } = await getDb().query<{ id: number; password_hash: string }>(
      "SELECT id, password_hash FROM users WHERE email = $1",
      [email],
    );
    const user = rows[0];
    if (user && (await verifyPassword(password, user.password_hash))) {
      userId = user.id;
    }
  } catch (error) {
    console.error("Login fehlgeschlagen:", error instanceof Error ? error.message : error);
    return { error: "Anmeldung derzeit nicht möglich. Bitte später erneut versuchen.", email };
  }

  if (!userId) {
    return { error: "E-Mail oder Passwort ist falsch.", email };
  }

  await createSession(userId);
  redirect(safeRedirectTarget(formData.get("from")));
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
