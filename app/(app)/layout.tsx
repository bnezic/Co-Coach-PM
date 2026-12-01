import Link from "next/link";
import { Suspense } from "react";
import { isDevPreview } from "@/lib/dev-preview";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "../login/actions";
import { NavigationSearch, SidebarNavigation } from "./navigation";
import { NavigationIcon } from "./navigation-icon";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <aside className="w-64 shrink-0 border-r bg-white">
        <div className="px-6 py-4">
          <Link href="/" className="font-bold">Co-Coach</Link>
        </div>

        <Link href="/projekte" className="mx-6 my-4 flex items-center gap-3 text-gray-600 hover:text-black">
          <NavigationIcon name="project" />
          <span>
            <span className="block text-sm font-bold text-black">Co-Coach</span>
            <span className="block text-xs">Projekt wechseln</span>
          </span>
        </Link>

        <SidebarNavigation />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b bg-white">
          <nav aria-label="Kopfleiste" className="flex flex-wrap items-center gap-6 px-6 py-4">
            <Suspense fallback={<span className="text-sm text-gray-400">Profil laden …</span>}>
              <UserMenu />
            </Suspense>
            <Link href="/projekte" className="flex items-center gap-2 text-gray-600 hover:text-black">
              <NavigationIcon name="projects" />
              Projekte
            </Link>
            <NavigationSearch />
          </nav>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </>
  );
}

async function UserMenu() {
  const user = await getCurrentUser();
  const preview = isDevPreview();
  const name = preview ? "Lokale Vorschau" : user.name;
  const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase() || "?";

  return (
    <details className="relative shrink-0">
      <summary aria-label={`Profil: ${name}`} className="flex cursor-pointer list-none items-center text-gray-600 hover:text-black [&::-webkit-details-marker]:hidden">
        <span className="flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium" aria-hidden="true">{initials}</span>
      </summary>
      <div className="absolute left-0 top-full z-30 mt-2 w-56 rounded border bg-white p-4 text-sm text-gray-600 shadow-sm">
        <p className="font-medium text-black">{name}</p>
        {preview ? (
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
