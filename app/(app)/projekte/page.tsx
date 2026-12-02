import Link from "next/link";
import { Suspense } from "react";

export default function ProjektePage({ searchParams }: PageProps<"/projekte">) {
  return (
    <section className="p-8">
      <h1 className="text-3xl font-bold">Projekte</h1>
      <Suspense>
        <SearchNotice searchParams={searchParams} />
      </Suspense>
      <Link href="/" className="mt-8 block rounded-xl border bg-white p-6 font-medium hover:bg-gray-50">Co-Coach</Link>
    </section>
  );
}

async function SearchNotice({ searchParams }: Pick<PageProps<"/projekte">, "searchParams">) {
  const { suche } = await searchParams;
  if (typeof suche !== "string" || !suche.trim()) return null;
  return <p role="status" className="mt-2 text-gray-600">Keine Bereiche für „{suche}“ gefunden.</p>;
}
