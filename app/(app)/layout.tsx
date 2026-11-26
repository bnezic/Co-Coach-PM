import Link from "next/link";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "../login/actions";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <header className="w-64 shrink-0 border-r bg-white">
        <nav className="flex flex-col items-center gap-6 px-6 py-4">
          <Link href="/" className="font-bold">
            Co-Coach
          </Link>

          <Link href="/meilensteine" className="text-gray-600 hover:text-black">
            Meilensteine
          </Link>

          <Link href="/projectboard" className="text-gray-600 hover:text-black">
            Projectboard
          </Link>

          <Link href="/wissensdatenbank" className="text-gray-600 hover:text-black">
            Wissensdatenbank
          </Link>
        </nav>
      </header>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="border-b bg-white">
          <nav className="flex items-center gap-6 px-6 py-4">
            <Link href="/meilensteine" className="text-gray-600 hover:text-black">
              Meilensteine
            </Link>

            <Link href="/projectboard" className="text-gray-600 hover:text-black">
              Projectboard
            </Link>

            <Link href="/wissensdatenbank" className="text-gray-600 hover:text-black">
              Wissensdatenbank
            </Link>

            <div className="ml-auto">
              <Suspense fallback={<span className="text-sm text-gray-400">…</span>}>
                <UserMenu />
              </Suspense>
            </div>
          </nav>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </>
  );
}

async function UserMenu() {
  const user = await getCurrentUser();
  return (
    <form action={logout} className="flex items-center gap-4">
      <span className="text-sm text-gray-600">{user.name}</span>
      <button type="submit" className="text-sm text-gray-600 hover:text-black">
        Abmelden
      </button>
    </form>
  );
}
