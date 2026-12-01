import Link from "next/link";

export default function ProjektePage() {
  return (
    <section className="p-8">
      <h1 className="text-3xl font-bold">Projekte</h1>
      <Link href="/" className="mt-8 block rounded-xl border bg-white p-6 font-medium hover:bg-gray-50">Co-Coach</Link>
    </section>
  );
}
