import type { Metadata } from "next";
import { Mail, MapPin, Phone, AlertTriangle } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Groupe Sapiens International au Burkina Faso (Ouagadougou) et en Afrique de l'Ouest.",
};

export default function ContactPage() {
  return (
    <div className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <SectionHeading
          eyebrow="Contact"
          title="Entrer en relation avec Groupe Sapiens International"
          description="Faites-nous part de vos besoins en ingénierie minière, études environnementales et sociales, qualité ou équipements de protection."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#0b1f3a] text-white p-8 space-y-6">
              <h3 className="text-xl font-bold">{SITE_CONFIG.name}</h3>

              <div className="space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#f5c451] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactArchive.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#f5c451] shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE_CONFIG.contactArchive.email}`}
                    className="hover:underline text-white"
                  >
                    {SITE_CONFIG.contactArchive.email}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#f5c451] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.contactArchive.phones.join(" / ")}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-amber-900 leading-relaxed">
                {SITE_CONFIG.contactArchive.archiveNote}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
