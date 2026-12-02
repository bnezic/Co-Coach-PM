import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { isDevPreview } from "@/lib/dev-preview";
import { logout } from "../login/actions";

// Zielseiten für das Suchfeld.
const searchPages = {
  "Übersicht": "/",
  "Projekte": "/projekte",
  "Teammitglieder": "/teammitglieder",
  "Projektboard": "/projectboard",
  "Meilensteine": "/meilensteine",
  "AI Coach": "/ai-coach",
  "Wissen": "/wissensdatenbank",
  "Team Health & Pulse": "/team-health",
  "AI Retrospektive": "/retrospektive",
};

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <header className="border-b bg-white">
        <nav aria-label="Kopfleiste" className="grid grid-cols-[1fr_auto] items-center gap-y-3 py-3 xl:grid-cols-[1fr_16rem_1fr] 2xl:grid-cols-[1fr_24rem_1fr]">
          <div className="flex min-w-0  gap-8 flex-wrap items-center xl:flex-nowrap">
            <Link href="/" className="w-40 shrink-0 xl:w-64">
              <Image src="/logowhite.svg" alt="Co-Coach" width={272} height={73} className="h-auto w-full" />
            </Link>

            <div className="flex items-center gap-18 whitespace-nowrap">
              <Link href="/projekte" className="py-2 font-medium text-gray-600 hover:text-black">
                Projekte
              </Link>
              <Link href="/teammitglieder" className="py-2 font-medium text-gray-600 hover:text-black">
                Teammitglieder
              </Link>
            </div>
          </div>

          <form action={searchNavigation} role="search" className="col-span-2 row-start-2 flex w-5/6 max-w-sm items-center justify-self-center gap-2 rounded border px-3 py-2 text-gray-600 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:w-full">
            <Icon path="M21 21l-5-5 M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Z" />
            <input
              type="search"
              name="query"
              list="navigation-search"
              aria-label="Bereiche durchsuchen"
              placeholder="Bereiche durchsuchen …"
              required
              className="min-w-0 flex-1 bg-transparent outline-none"
            />
            <datalist id="navigation-search">
              {Object.keys(searchPages).map((label) => <option key={label} value={label} />)}
            </datalist>
            <button type="submit" className="sr-only">Suchen</button>
          </form>

          <div className="col-start-2 row-start-1 mr-6 justify-self-end xl:col-start-3">
            <Suspense fallback={<span className="text-gray-400">Profil laden …</span>}>
              <UserMenu />
            </Suspense>
          </div>
        </nav>
      </header>

      <div className="flex flex-1">
        <aside className="w-64 shrink-0 border-r bg-white">
          <Link href="/projekte" className="mx-6 my-6 block text-gray-600 hover:text-black">
            <span className="block text-xl font-bold text-black">Co-Coach</span>
            <span className="block text-md">Projekt wechseln</span>
          </Link>

          <nav aria-label="Seitennavigation" className="flex flex-col gap-6 px-6 py-4">
            <Link href="/" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M4 4h16v16H4z M9 4v16 M15 4v16" />
              Dashboard
            </Link>
            <Link href="/projectboard" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M4 4h16 M4 8h4v11H4z M10 8h4v7h-4z M16 8h4v9h-4z" />
              Projektboard
            </Link>
            <Link href="/meilensteine" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M5 21V3 M5 4h14l-3 4 3 4H5" />
              Meilensteine
            </Link>
            <Link href="/ai-coach" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M16 8l-2 6-6 2 2-6 6-2Z" />
              AI Coach
            </Link>
            <Link href="/wissensdatenbank" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M5 3h14v18H5z M5 7h14 M5 17h14" />
              Wissen
            </Link>
            <Link href="/team-health" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
              Team Health &amp; Pulse
            </Link>
            <Link href="/retrospektive" className="flex items-center gap-3 text-gray-600 hover:text-black">
              <Icon path="M20 4v6h-6 M4 20v-6h6 M5.1 9a7 7 0 0 1 11.6-4L20 10 M4 14l3.3 5A7 7 0 0 0 18.9 15" />
              AI Retrospektive
            </Link>
          </nav>
        </aside>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

async function searchNavigation(formData: FormData) {
  "use server";
  const query = String(formData.get("query") ?? "").trim();
  const term = query.toLocaleLowerCase("de");
  const match = Object.entries(searchPages).find(([label]) => label.toLocaleLowerCase("de").includes(term));
  redirect(query && match ? match[1] : `/projekte?suche=${encodeURIComponent(query)}`);
}

async function UserMenu() {
  const { name } = await getCurrentUser();

  return (
    <details className="relative">
      <summary aria-label={`Profil: ${name}`} className="flex cursor-pointer list-none text-gray-600 hover:text-black [&::-webkit-details-marker]:hidden">
        <span className="flex h-9 w-9 items-center justify-center rounded-full border font-medium" aria-hidden="true">{name.charAt(0).toUpperCase()}</span>
      </summary>
      <div className="absolute right-0 top-full z-30 mt-2 w-56 rounded border bg-white p-4 text-gray-600 shadow-sm">
        <p className="font-medium text-black">{name}</p>
        {isDevPreview() ? (
          <p className="mt-2">Ohne Anmeldung</p>
        ) : (
          <form action={logout} className="mt-3">
            <button type="submit" className="hover:text-black">Abmelden</button>
          </form>
        )}
      </div>
    </details>
  );
}

// Gemeinsamer SVG-Rahmen für die Navigationsicons.
function Icon({ path }: { path: string }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={path} />
    </svg>
  );
}
