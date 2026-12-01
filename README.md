This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Edit and preview pages locally

```bash
npm run dev
```

Open http://127.0.0.1:3000. The default development command skips login
and the user database lookup, and shows a local preview badge. It cannot activate
in production. Stop any running dev server before switching modes.

Edit `app/(app)/page.tsx` for the home page and the `page.tsx` files under
`app/(app)/meilensteine`, `projectboard`, and `wissensdatenbank` for each section.
Changes appear automatically. Shared navigation is in `app/(app)/layout.tsx`;
`app/layout.tsx` contains the global document and fonts.

## Test real login

1. Configure `DATABASE_URL` and a random `SESSION_SECRET` of at least 32 characters
   in `.env.local` using `.env.example` as a reference.
2. Start PostgreSQL and run `npm run db:check`.
3. Create an account with `npm run user:create -- <email> <password> [name]`
   (password must have at least eight characters).
4. Run `npm run dev:auth` and open http://127.0.0.1:3000/login.

The preview command is for editing UI. Use `npm run dev:auth` to test
sessions, permissions, and database behavior.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Lokale PostgreSQL-Datenbank

PostgreSQL 18 läuft lokal über Homebrew. Die Datenbank `cocoach` gehört dem
Anwendungsbenutzer `cocoach_app`. Das erzeugte Passwort und die Verbindungsadresse
stehen in `.env.local`; diese Datei wird von Git ignoriert. `.env.example` enthält
nur eine Vorlage. Die Datenbank ist zunächst leer; fachliche Tabellen können
anschließend passend zur Anwendung ergänzt werden.

```bash
brew services start postgresql@18
npm run db:check
npm run dev
```

Nach Änderungen an `.env.local` den Next.js-Entwicklungsserver neu starten.
Für einen anderen Rechner PostgreSQL bereitstellen, eine eigene Datenbank und
einen Benutzer anlegen und `.env.example` als `.env.local` mit eigenen Zugangsdaten
konfigurieren. Die lokale Datenbank wird nicht mit dem Repository veröffentlicht.

Server Components, Server Actions und Route Handlers mit Node.js-Runtime können
über den Pool in `lib/db.ts` zugreifen:

```ts
import { getDb } from "@/lib/db";

const result = await getDb().query("SELECT $1::text AS message", ["Hallo CoCoach"]);
```

Werte immer als SQL-Parameter übergeben. Der Datenbankzugriff ist serverseitig;
`DATABASE_URL` darf keinen `NEXT_PUBLIC_`-Präfix erhalten.

Verbindungspooling: https://node-postgres.com/features/pooling
