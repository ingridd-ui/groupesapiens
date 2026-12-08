"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { MAIN_NAV, SITE_CONFIG } from "@/content/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="bg-[#0b1f3a] text-slate-200 text-xs py-1.5 px-4">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2">
          <span>{SITE_CONFIG.location}</span>
          <span className="text-[#f5c451] font-medium">
            « {SITE_CONFIG.mottoLogo} »
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:rounded-lg"
            aria-label={`${SITE_CONFIG.name} — Accueil`}
          >
            <div className="relative h-13 w-13 shrink-0 rounded-full bg-white p-0.5 ring-1 ring-slate-200 shadow-sm">
              <Image
                src="/logos/logo-officiel.jpg"
                alt={`Logo officiel ${SITE_CONFIG.name}`}
                width={52}
                height={52}
                className="h-full w-full object-contain rounded-full"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block text-base sm:text-lg font-bold tracking-tight text-[#0b1f3a] group-hover:text-[#1d70b8] transition-colors">
                GROUPE SAPIENS
              </span>
              <span className="block text-xs font-semibold tracking-widest uppercase text-[#b87f0b]">
                International
              </span>
            </div>
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
            {MAIN_NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors min-h-[44px] inline-flex items-center ${
                    active
                      ? "bg-[#0b1f3a] text-white"
                      : "text-slate-700 hover:bg-slate-100 hover:text-[#0b1f3a]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-lg p-2.5 text-slate-700 hover:bg-slate-100 min-h-[44px] min-w-[44px]"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {MAIN_NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`block rounded-lg px-4 py-3 text-base font-medium min-h-[44px] ${
                  active
                    ? "bg-[#0b1f3a] text-white"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}
