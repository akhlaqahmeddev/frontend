"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart2, FileText, Search, Network } from "lucide-react";

const links = [
  { href: "/transcripts", label: "Transcripts", icon: FileText },
  { href: "/search", label: "Semantic Search", icon: Search },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/graph", label: "Graph", icon: Network },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 h-screen border-r bg-white p-6 flex flex-col">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Brain</h1>

      <nav className="flex flex-col gap-4">
        {links.map((l) => {
          const active = pathname.startsWith(l.href);

          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 px-2 py-2 rounded-md text-sm transition
                ${active ? "bg-gray-200 text-black" : "text-gray-700 hover:bg-gray-100"}
              `}
            >
              <l.icon size={18} />
              {l.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-6 text-gray-400 text-xs">
        © 2025 Brain AI
      </div>
    </aside>
  );
}
