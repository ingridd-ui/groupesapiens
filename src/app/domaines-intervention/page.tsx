import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { EXPERTISE_DOMAINS } from "@/content/expertise";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

export const metadata: Metadata = {
  title: "Domaines d'intervention — Expertise & Services",
  description:
    "Ingénierie minière, géophysique, géochimie, géotechnique, EIES, développement durable, logistique minière, management de la qualité ISO/SFI et EPI.",
};

export default function DomainesInterventionPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <ArchiveBadge label="Contenu authentique issu de expertise-et-services.php (2015–2022)" />
          <SectionHeading
            eyebrow="Expertise & Services"
            title="Nos domaines d'intervention"
            description="Des prestations techniques, environnementales, sociales et logistiques adaptées aux projets miniers et aux grands projets de développement."
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EXPERTISE_DOMAINS.map((domain) => (
            <section
              key={domain.id}
              id={domain.id}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5 scroll-mt-28"
            >
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#0b1f3a]">
                  {domain.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">{domain.summary}</p>
              </div>

              {domain.details.length > 0 && (
                <ul className="space-y-2.5">
                  {domain.details.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-[#1d70b8] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {domain.subSections && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {domain.subSections.map((sub) => (
                    <div
                      key={sub.title}
                      className="rounded-xl bg-slate-50 border border-slate-100 p-4 space-y-2"
                    >
                      <h4 className="text-sm font-bold text-[#0b1f3a]">
                        {sub.title}
                      </h4>
                      <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                        {sub.items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-slate-400 pt-2 border-t border-slate-100">
                {domain.sourceNote}
              </p>
            </section>
          ))}
        </div>

        <div className="rounded-2xl bg-[#0b1f3a] text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">
              Besoin d&apos;un accompagnement technique ou d&apos;équipements ?
            </h3>
            <p className="text-slate-300 text-sm">
              Faites-nous part de vos besoins pour une étude adaptée à votre projet.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#d99b16] px-6 py-3.5 text-sm font-bold text-[#0b1f3a] hover:bg-[#eab308] transition-colors shrink-0 min-h-[44px]"
          >
            Prendre contact
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
