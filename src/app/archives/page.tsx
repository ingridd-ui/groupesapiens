import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Newspaper } from "lucide-react";
import { ARCHIVE_ARTICLES, ARCHIVE_HEADLINES_2012 } from "@/content/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

export const metadata: Metadata = {
  title: "Archives historiques (2012–2013)",
  description:
    "Patrimoine numérique de Groupe Sapiens International : articles et brèves de la première version du site (2012–2013).",
};

export default function ArchivesPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="space-y-4">
          <ArchiveBadge label="Patrimoine numérique préservé (2012–2013)" />
          <SectionHeading
            eyebrow="Mémoire du site"
            title="Archives historiques"
            description="Contenus publiés sur la première version du site groupesapiens.com (2012–2013) et conservés dans leur contexte historique d'origine."
          />
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-[#0b1f3a]">
            Article complet récupéré
          </h3>
          {ARCHIVE_ARTICLES.map((art) => (
            <article
              key={art.slug}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="font-semibold text-[#1d70b8]">{art.category}</span>
                <span>•</span>
                <span>Publié le {art.publishedAt}</span>
                <span>•</span>
                <span>Par {art.author}</span>
              </div>
              <h4 className="text-2xl font-bold text-[#0b1f3a]">{art.title}</h4>
              <p className="text-slate-600 leading-relaxed">{art.excerpt}</p>
              <div className="pt-2">
                <Link
                  href={`/archives/${art.slug}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1d70b8] transition-colors min-h-[44px]"
                >
                  Lire l&apos;article archivé complet
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="space-y-6">
          <div className="space-y-1">
            <h3 className="text-xl font-bold text-[#0b1f3a]">
              Brèves & titres archivés (textes complets non capturés)
            </h3>
            <p className="text-sm text-slate-600">
              Ces titres et extraits étaient visibles sur la page d&apos;accueil archivée le 29 juin 2013. Leurs pages détaillées n&apos;ont pas été sauvegardées par la Wayback Machine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ARCHIVE_HEADLINES_2012.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2"
              >
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Newspaper className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  <span>{item.date}</span>
                </div>
                <h4 className="font-bold text-[#0b1f3a]">{item.title}</h4>
                <p className="text-sm text-slate-600">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
