import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { isDevPreview } from "./dev-preview";
import { getDb } from "./db";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS, signSession, verifySession } from "./session-token";

export type User = {
  id: number;
  name: string;
  email: string;
};

export async function createSession(userId: number) {
  const token = await signSession(userId);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function deleteSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** Liefert den eingeloggten Benutzer oder leitet auf /login um. */
export async function getCurrentUser(): Promise<User> {
  "use cache: private";

  if (isDevPreview()) return { id: 0, name: "Lokale Vorschau", email: "" };

  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  if (!session) redirect("/login");

  const { rows } = await getDb().query<User>(
    "SELECT id, name, email FROM users WHERE id = $1",
    [session.userId],
  );
  const user = rows[0];
  if (!user) redirect("/login");

  return { id: user.id, name: user.name, email: user.email };
}
