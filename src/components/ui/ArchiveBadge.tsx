import { Archive } from "lucide-react";

interface ArchiveBadgeProps {
  label: string;
}

export function ArchiveBadge({ label }: ArchiveBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-medium text-amber-900">
      <Archive className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
      {label}
    </span>
  );
}
