import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ARCHIVE_ARTICLES } from "@/content/projects";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

const article = ARCHIVE_ARTICLES[0]!;

export const metadata: Metadata = {
  title: article.title,
  description: article.excerpt,
};

export default function KiakaArchivePage() {
  return (
    <article className="py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/archives"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1d70b8] hover:text-[#0b1f3a]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Retour aux archives
        </Link>

        <header className="space-y-4 border-b border-slate-200 pb-8">
          <ArchiveBadge label={article.category} />
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0b1f3a] leading-tight">
            {article.title}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-slate-500">
            <span>Publié le {article.publishedAt}</span>
            <span>•</span>
            <span>Auteur : {article.author}</span>
          </div>
          <p className="text-xs text-slate-400">
            Source : {article.archiveSource}
          </p>
        </header>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          {article.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              {sec.heading && (
                <h2 className="text-2xl font-bold text-[#0b1f3a]">
                  {sec.heading}
                </h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
