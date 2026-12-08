import Link from "next/link";
import Image from "next/image";
import { MAIN_NAV, SITE_CONFIG } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-[#0b1f3a] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-white p-1 shrink-0">
                <Image
                  src="/logos/logo-officiel.png"
                  alt={`Logo ${SITE_CONFIG.name}`}
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-white font-bold text-lg tracking-tight">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs text-[#f5c451] uppercase tracking-wider font-medium">
                  {SITE_CONFIG.mottoLogo}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-300 max-w-md">
              {SITE_CONFIG.description}
            </p>
            <p className="text-sm font-semibold text-white">
              « {SITE_CONFIG.mottoFooter} »
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 font-sans">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-sm">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white mb-4 font-sans">
              Implantation & Contact
            </h2>
            <p className="text-slate-300">{SITE_CONFIG.location}</p>
            <p className="text-slate-400 text-xs leading-relaxed">
              {SITE_CONFIG.contactArchive.address}
            </p>
            <p>
              <a
                href={`mailto:${SITE_CONFIG.contactArchive.email}`}
                className="text-[#f5c451] hover:underline"
              >
                {SITE_CONFIG.contactArchive.email}
              </a>
            </p>
            <p className="text-xs text-slate-400">
              {SITE_CONFIG.contactArchive.archiveNote}
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Contenus reconstitués
            à partir des archives officielles de groupesapiens.com (2012–2022).
          </p>
          <p>
            Fichier source vectoriel officiel du logo en attente de validation
            éditoriale.
          </p>
        </div>
      </div>
    </footer>
  );
}
