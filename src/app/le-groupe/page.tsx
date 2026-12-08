import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { ABOUT_TEAM_ITEMS, SITE_CONFIG, VISION_MISSION } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

export const metadata: Metadata = {
  title: "Le Groupe — Qui sommes-nous, Vision & Mission",
  description:
    "Présentation de Groupe Sapiens International : équipe pluridisciplinaire au Burkina Faso et en Afrique de l'Ouest, vision et mission pour un développement durable.",
};

export default function LeGroupePage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="space-y-4">
          <ArchiveBadge label="Contenu authentique issu de qui-sommes-nous.php & vision-et-mission.php" />
          <SectionHeading
            eyebrow="Présentation institutionnelle"
            title="Qui sommes-nous ?"
            description={`${SITE_CONFIG.name} est basé au Burkina Faso avec des activités dans la sous-région ouest-africaine.`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-5">
              <h3 className="text-xl font-bold text-[#0b1f3a]">
                Le Groupe SAPIENS, c&apos;est une équipe professionnelle pluridisciplinaire :
              </h3>
              <ul className="space-y-4">
                {ABOUT_TEAM_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-[#1d70b8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-slate-700 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <section
              id="vision-mission"
              className="rounded-2xl bg-[#0b1f3a] text-white p-8 sm:p-10 space-y-6 scroll-mt-28"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-[#f5c451]">
                Vision & Mission
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold">
                {VISION_MISSION.principle}
              </h3>
              <p className="text-slate-200 leading-relaxed">
                {VISION_MISSION.vision}
              </p>
              <p className="text-slate-200 leading-relaxed">
                {VISION_MISSION.mission}
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center space-y-4">
              <Image
                src="/logos/logo-officiel.png"
                alt={`Logo ${SITE_CONFIG.name}`}
                width={120}
                height={120}
                className="mx-auto object-contain"
              />
              <p className="text-sm font-bold text-[#0b1f3a]">
                « {SITE_CONFIG.mottoLogo} »
              </p>
              <p className="text-xs text-slate-600">
                {SITE_CONFIG.location}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                Transparence éditoriale
              </p>
              <p className="text-xs text-amber-900/90 leading-relaxed">
                Le « Message du Directeur Exécutif » figurait au menu historique du site mais n&apos;a pas été conservé dans les archives Wayback Machine. Il pourra être réintégré dès transmission du texte validé par la direction.
              </p>
            </div>

            <Link
              href="/domaines-intervention"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#1d70b8] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#0b1f3a] transition-colors min-h-[44px]"
            >
              Découvrir nos domaines d&apos;intervention
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
