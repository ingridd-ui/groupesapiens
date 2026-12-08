import type { Metadata } from "next";
import { Download, FileText } from "lucide-react";
import { STANDARDS_DOCUMENTS } from "@/content/standards";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchiveBadge } from "@/components/ui/ArchiveBadge";

export const metadata: Metadata = {
  title: "Publications & Ressources — Principes & Standards",
  description:
    "Guides et référentiels internationaux téléchargeables : E3 Plus, Normes SFI/IFC, Principes de l'Équateur, ICMM, Principes OCDE, Principes Volontaires et Processus de Kimberley.",
};

export default function PublicationsRessourcesPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4">
          <ArchiveBadge label="7 documents PDF authentiques récupérés de principes-et-standards.php (2016)" />
          <SectionHeading
            eyebrow="Principes & Standards"
            title="Publications et ressources documentaires"
            description="Documentation de référence relative aux domaines d'intervention de Groupe Sapiens International : exploration responsable, finance durable, sécurité et droits humains."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STANDARDS_DOCUMENTS.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between gap-5"
            >
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                  <FileText className="h-6 w-6 text-[#1d70b8]" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-[#0b1f3a]">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {doc.description}
                  </p>
                  <p className="text-xs text-slate-400">
                    Fichier : {doc.fileName} • {doc.fileSizeLabel} • Capture Wayback du {doc.archiveDate}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end pt-3 border-t border-slate-100">
                <a
                  href={doc.fileUrl}
                  download={doc.fileName}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0b1f3a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1d70b8] transition-colors min-h-[44px]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Télécharger le PDF
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
