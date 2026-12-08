import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  FileText,
  HardHat,
  Layers,
  ShieldCheck,
  Truck,
  Users,
  Leaf,
} from "lucide-react";
import { SITE_CONFIG, VISION_MISSION } from "@/content/site";
import { EXPERTISE_DOMAINS } from "@/content/expertise";
import { CLIENT_REFERENCES } from "@/content/projects";
import { STANDARDS_DOCUMENTS } from "@/content/standards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  mine: <Compass className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  "grands-projets": <Layers className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  "developpement-durable": <Leaf className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  "renforcement-capacites": <Users className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  "logistique-miniere": <Truck className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  plaidoyer: <Users className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  "management-qualite": <ShieldCheck className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
  "equipements-protection": <HardHat className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />,
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0b1f3a] via-[#102a4d] to-[#153a6b] text-white">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, #d99b16 0%, transparent 45%), radial-gradient(circle at 15% 85%, #1d70b8 0%, transparent 40%)",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#f5c451]">
                Burkina Faso & Afrique de l&apos;Ouest
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                Groupe Sapiens International
              </h1>
              <p className="text-xl sm:text-2xl font-medium text-[#f5c451]">
                « {SITE_CONFIG.mottoLogo} »
              </p>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {VISION_MISSION.vision}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/domaines-intervention"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#d99b16] px-6 py-3.5 text-sm font-bold text-[#0b1f3a] shadow-lg hover:bg-[#eab308] transition-colors min-h-[44px]"
                >
                  Nos domaines d&apos;intervention
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors min-h-[44px]"
                >
                  Nous contacter
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="rounded-3xl bg-white p-8 shadow-2xl ring-1 ring-white/20 max-w-xs w-full text-center space-y-4">
                <div className="mx-auto h-40 w-40 relative">
                  <Image
                    src="/logos/logo-officiel.png"
                    alt={`Logo officiel ${SITE_CONFIG.name} — ${SITE_CONFIG.mottoLogo}`}
                    width={160}
                    height={160}
                    className="h-full w-full object-contain"
                    priority
                  />
                </div>
                <div className="border-t border-slate-100 pt-4">
                  <p className="text-sm font-bold text-[#0b1f3a]">
                    Qualité & Excellence
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {SITE_CONFIG.mottoFooter}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Band */}
      <section className="bg-slate-50 border-b border-slate-200/80 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-[#1d70b8]">
                Notre vocation
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0b1f3a]">
                {VISION_MISSION.principle}
              </h2>
              <p className="text-slate-600 leading-relaxed">
                {VISION_MISSION.mission}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <p className="text-sm font-bold text-[#0b1f3a]">
                {VISION_MISSION.modernHuman.intro}
              </p>
              <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
                {VISION_MISSION.modernHuman.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-[#1d70b8] pt-1">
                {VISION_MISSION.modernHuman.outro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Domaines d'intervention */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Expertise & Services"
              title="Huit pôles d'intervention complémentaires"
              description="Une équipe pluridisciplinaire d'ingénieurs des mines, géologues, géophysiciens, sociologues, ingénieurs du développement rural et logisticiens."
            />
            <Link
              href="/domaines-intervention"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1d70b8] hover:text-[#0b1f3a] shrink-0"
            >
              Voir le détail des services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {EXPERTISE_DOMAINS.map((domain) => (
              <article
                key={domain.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-[#1d70b8]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                    {DOMAIN_ICONS[domain.id]}
                  </div>
                  <h3 className="text-lg font-bold text-[#0b1f3a] mb-2">
                    {domain.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {domain.summary}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    href={`/domaines-intervention#${domain.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1d70b8] hover:text-[#0b1f3a]"
                  >
                    En savoir plus
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Réalisations & Confiance */}
      <section className="py-16 sm:py-24 bg-[#0b1f3a] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#f5c451] mb-2">
                Ils nous font confiance
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Références documentées au Burkina Faso
              </h2>
              <p className="mt-3 text-slate-300 max-w-2xl">
                Missions d&apos;EIES, de Plans d&apos;Action de Réinstallation (PAR/PSR) et de suivi environnemental conformes aux standards SFI et BAD.
              </p>
            </div>
            <Link
              href="/projets-et-realisations"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/20 transition-colors shrink-0"
            >
              Toutes les références
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CLIENT_REFERENCES.slice(0, 3).map((ref) => (
              <article
                key={ref.id}
                className="rounded-2xl bg-white/5 border border-white/10 p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#f5c451]">{ref.client}</h3>
                  <span className="text-xs text-slate-300 bg-white/10 px-2.5 py-1 rounded-full">
                    {ref.archiveDate}
                  </span>
                </div>
                <p className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                  {ref.sector}
                </p>
                <ul className="space-y-2 text-sm text-slate-200 list-disc pl-4">
                  {ref.missions.slice(0, 3).map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Publications & Archives */}
      <section className="py-16 sm:py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <SectionHeading
              eyebrow="Principes & Standards"
              title="Bibliothèque de référence internationale"
              description="Sept guides et référentiels internationaux récupérés des archives officielles et mis à disposition en téléchargement direct."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {STANDARDS_DOCUMENTS.slice(0, 4).map((doc) => (
                <a
                  key={doc.id}
                  href={doc.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-white border border-slate-200 p-4 hover:border-[#1d70b8] transition-colors flex items-start gap-3"
                >
                  <FileText className="h-5 w-5 text-[#1d70b8] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0b1f3a]">
                      {doc.shortName}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      PDF • {doc.fileSizeLabel}
                    </p>
                  </div>
                </a>
              ))}
            </div>
            <Link
              href="/publications-et-ressources"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#1d70b8] hover:text-[#0b1f3a]"
            >
              Accéder aux 7 documents PDF
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-8 shadow-sm space-y-4">
              <ArchiveBadge label="Patrimoine numérique 2012–2013" />
              <h3 className="text-2xl font-bold text-[#0b1f3a]">
                Archives historiques préservées
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Retrouvez les articles de la première version du site (2012–2013), dont le dossier consacré au gisement d&apos;or de Kiaka, ainsi que les partenaires historiques documentés.
              </p>
              <Link
                href="/archives"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#153159] transition-colors min-h-[44px]"
              >
                Consulter les archives
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
