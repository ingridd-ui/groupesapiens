import type { Metadata } from "next";
import { Building2, CheckCircle2 } from "lucide-react";
import { CLIENT_REFERENCES, HISTORICAL_PARTNERS_2012 } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

export const metadata: Metadata = {
  title: "Projets & Réalisations — Ils nous font confiance",
  description:
    "Références documentées de Groupe Sapiens International : Orezone, SEMAFO, Windiga Énergie, Endeavour Mining et Gouvernement du Burkina Faso.",
};

export default function ProjetsRealisationsPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-4">
          <ArchiveBadge label="Références issues de ilsnousfontconfiance.php (archive 2022)" />
          <SectionHeading
            eyebrow="Ils nous font confiance"
            title="Projets & Réalisations"
            description="Missions d'études d'impacts environnementaux et sociaux (EIES), Plans d'Action de Réinstallation (PAR/PSR) et suivis environnementaux réalisés au Burkina Faso."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CLIENT_REFERENCES.map((ref) => (
            <article
              key={ref.id}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-[#1d70b8]" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#0b1f3a]">{ref.client}</h3>
                    <p className="text-xs font-medium text-slate-500">{ref.sector}</p>
                  </div>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  {ref.archiveDate}
                </span>
              </div>

              <ul className="space-y-2.5">
                {ref.missions.map((m) => (
                  <li key={m} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="h-4 w-4 text-[#1d70b8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {ref.standards.map((std) => (
                  <span
                    key={std}
                    className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-xs font-semibold text-amber-900"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-8 space-y-5">
          <div className="space-y-2">
            <ArchiveBadge label="Mentions historiques (archive Joomla 2012–2013)" />
            <h3 className="text-2xl font-bold text-[#0b1f3a]">
              Partenaires mentionnés dans les archives de 2012
            </h3>
            <p className="text-sm text-slate-600">
              Ces entités figuraient dans la rubrique « Partenaires » de la version 2012–2013 du site. Elles sont conservées ici à titre d&apos;archive historique.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {HISTORICAL_PARTNERS_2012.map((p) => (
              <div
                key={p.name}
                className="rounded-xl bg-white border border-slate-200 p-4 space-y-1"
              >
                <p className="font-bold text-[#0b1f3a]">{p.name}</p>
                <p className="text-xs text-slate-500">
                  Date archivée : {p.date} • {p.source}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
