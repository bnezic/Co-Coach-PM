"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NavigationIcon, type IconName } from "./navigation-icon";

const navigation: { href: string; label: string; icon: IconName; description?: string }[] = [
  { href: "/", label: "Übersicht", icon: "overview" },
  { href: "/projectboard", label: "Projektboard", icon: "board" },
  { href: "/meilensteine", label: "Meilensteine", icon: "milestone" },
  { href: "/ai-coach", label: "AI Coach", icon: "coach" },
  { href: "/wissensdatenbank", label: "Wissen", icon: "knowledge" },
  { href: "/team-health", label: "Team Health & Pulse", icon: "health", description: "Wie geht es dem Team? (anonym)" },
  { href: "/retrospektive", label: "AI Retrospektive", icon: "retrospective", description: "Rückblick auf die letzte Phase" },
  { href: "/teammitglieder", label: "Teammitglieder", icon: "team" },
];

export function SidebarNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Seitennavigation" className="flex flex-col gap-6 px-6 py-4">
      {navigation.map(({ href, label, icon, description }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`flex items-center gap-3 hover:text-black ${pathname === href ? "font-medium text-black" : "text-gray-600"}`}>
          <NavigationIcon name={icon} />
          <span>
            <span className="block">{label}</span>
            {description && <span className="block text-xs font-normal text-gray-500">{description}</span>}
          </span>
        </Link>
      ))}
    </nav>
  );
}

export function NavigationSearch() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const term = query.trim().toLocaleLowerCase("de");
  const results = [...navigation, { href: "/projekte", label: "Projekte", icon: "projects" as const }]
    .filter(({ label }) => label.toLocaleLowerCase("de").includes(term));
  const open = focused && term.length > 0;

  return (
    <div role="search" aria-label="Bereiche durchsuchen" className="relative w-full max-w-sm" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
    }}>
      <div className="flex items-center gap-2 rounded border px-3 py-2 text-gray-600">
        <NavigationIcon name="search" />
        <input type="search" aria-label="Bereiche durchsuchen" placeholder="Bereiche durchsuchen …" value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => setFocused(true)} onKeyDown={(event) => {
          if (event.key === "Escape") setFocused(false);
        }} className="min-w-0 flex-1 bg-transparent text-sm outline-none" />
      </div>
      {open && (
        <div className="absolute left-0 right-0 top-full z-20 mt-2 rounded border bg-white p-2 text-sm shadow-sm">
          <p role="status" className="sr-only">{results.length} Treffer</p>
          {results.length ? results.map(({ href, label, icon }) => (
            <Link key={href} href={href} onClick={() => { setQuery(""); setFocused(false); }} className="flex items-center gap-3 rounded px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-black focus:bg-gray-50">
              <NavigationIcon name={icon} />
              {label}
            </Link>
          )) : <p className="px-3 py-2 text-gray-500">Keine Bereiche gefunden.</p>}
        </div>
      )}
    </div>
  );
}
