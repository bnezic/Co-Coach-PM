import Link from "next/link";

export default function HomePage() {
  return (
    <section className="p-8">
      <h1 className="text-3xl font-bold">Co-Coach</h1>
      <p className="mt-2 text-gray-600">Dein Überblick für die Projektarbeit.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["/meilensteine", "Meilensteine"],
          ["/projectboard", "Projectboard"],
          ["/wissensdatenbank", "Wissensdatenbank"],
        ].map(([href, title]) => (
          <Link key={href} href={href} className="rounded-xl border bg-white p-6 font-medium hover:bg-gray-50">
            {title}
          </Link>
        ))}
      </div>
    </section>
  );
}
