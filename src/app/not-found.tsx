import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 px-4 text-center space-y-6 max-w-xl mx-auto">
      <p className="text-sm font-bold uppercase tracking-widest text-[#1d70b8]">
        Erreur 404
      </p>
      <h1 className="text-4xl font-bold text-[#0b1f3a]">Page introuvable</h1>
      <p className="text-slate-600">
        La page demandée n&apos;existe pas ou a été déplacée lors de la refonte du site de Groupe Sapiens International.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center rounded-xl bg-[#0b1f3a] px-6 py-3 text-sm font-bold text-white hover:bg-[#1d70b8] transition-colors min-h-[44px]"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
