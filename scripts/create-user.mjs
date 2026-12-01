// Legt die users-Tabelle an (falls nötig) und erstellt bzw. aktualisiert einen Benutzer.
// Aufruf: npm run user:create -- <email> <passwort> [name]
import nextEnv from "@next/env";
import pg from "pg";
import { randomBytes, scryptSync } from "node:crypto";

nextEnv.loadEnvConfig(process.cwd(), true);

const [email, password, name] = process.argv.slice(2);
if (!email || !password) {
  console.error("Aufruf: npm run user:create -- <email> <passwort> [name]");
  process.exit(1);
}
if (password.length < 8) {
  console.error("Das Passwort muss mindestens 8 Zeichen lang sein.");
  process.exit(1);
}
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL fehlt. Bitte .env.local konfigurieren.");
}

// Gleiches Format wie lib/password.ts
const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64);
const passwordHash = `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 5000 });

try {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id            SERIAL PRIMARY KEY,
      email         TEXT NOT NULL UNIQUE,
      name          TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);

  const normalizedEmail = email.trim().toLowerCase();
  const { rows } = await pool.query(
    `INSERT INTO users (email, name, password_hash)
     VALUES ($1, $2, $3)
     ON CONFLICT (email) DO UPDATE
       SET password_hash = EXCLUDED.password_hash,
           name = COALESCE($4, users.name)
     RETURNING id, email, name`,
    [normalizedEmail, name ?? normalizedEmail.split("@")[0], passwordHash, name ?? null],
  );
  console.log("Benutzer gespeichert:", rows[0]);
} catch (error) {
  console.error("Benutzer konnte nicht gespeichert werden:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
