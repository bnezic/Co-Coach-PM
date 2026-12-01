const iconPaths = {
  overview: "M4 4h16v16H4z M9 4v16 M15 4v16",
  board: "M4 4h16 M4 8h4v11H4z M10 8h4v7h-4z M16 8h4v9h-4z",
  milestone: "M5 21V3 M5 4h14l-3 4 3 4H5",
  coach: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z M16 8l-2 6-6 2 2-6 6-2Z",
  knowledge: "M5 3h14v18H5z M5 7h14 M5 17h14",
  health: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
  retrospective: "M20 4v6h-6 M4 20v-6h6 M5.1 9a7 7 0 0 1 11.6-4L20 10 M4 14l3.3 5A7 7 0 0 0 18.9 15",
  team: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8",
  project: "M13 2 4 14h7l-1 8 10-12h-7l1-8Z",
  projects: "M3 7h7l2 2h9v12H3z M3 7V3h7l2 2h9v4",
  search: "M21 21l-5-5 M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 0 0 0-15Z",
};

export type IconName = keyof typeof iconPaths;

export function NavigationIcon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d={iconPaths[name]} />
    </svg>
  );
}
