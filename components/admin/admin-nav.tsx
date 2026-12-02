"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/app/admin/actions";

const tabs = [
  { href: "/admin/shows", label: "Shows" },
  { href: "/admin/music", label: "Music" },
  { href: "/admin/merch", label: "Merch" },
  { href: "/admin/newsletter", label: "Newsletter" },
] as const;

export function AdminNav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-white/15 bg-msb-brown">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <p className="font-display text-sm tracking-[0.25em] text-white">MSB ADMIN</p>
          <nav aria-label="Admin sections" className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const active = pathname === tab.href;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`border px-3 py-1.5 font-display text-xs tracking-[0.18em] transition ${
                    active
                      ? "border-white bg-white !text-[var(--msb-brown)]"
                      : "border-white/40 text-white hover:border-white hover:!text-white"
                  }`}
                >
                  {tab.label.toUpperCase()}
                </Link>
              );
            })}
          </nav>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="border border-white/40 px-4 py-2 font-display text-xs tracking-[0.18em] text-white transition hover:border-white"
          >
            SIGN OUT
          </button>
        </form>
      </div>
    </header>
  );
}