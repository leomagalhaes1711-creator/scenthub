import { CATEGORY_COLORS } from "@/lib/liquid";
import type { NoteType, PerfumeNotesGrouped, NoteCategory } from "@/types/note";

const TIERS: {
  type: NoteType;
  title: string;
  subtitle: string;
}[] = [
  { type: "top", title: "Topo", subtitle: "Primeiros 15 min" },
  { type: "heart", title: "Coração", subtitle: "2 a 4 h" },
  { type: "base", title: "Base", subtitle: "6 h +" },
];

// Ícones SVG estilo editorial/minimalista (inspirado OlfaStory)
// Stroke 1.5, viewBox 0 0 32 32 para mais detalhe, renderizado em 14x14
const CATEGORY_ICONS: Record<NoteCategory, React.ReactNode> = {
  Cítrico: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Citrus slice minimal */}
      <circle cx="16" cy="16" r="13" strokeWidth="1" />
      <path d="M16 3v10M16 19v10M3 16h10M19 16h10" strokeWidth="1" />
      <circle cx="16" cy="16" r="5" strokeWidth="1" />
      <path d="M16 11v5M13.5 13.5h5" strokeWidth="1" />
    </svg>
  ),
  Frutado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Pear/apple silhouette */}
      <path d="M16 4c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10z" />
      <path d="M16 8c2.2 0 4 1.8 4 4s-1.8 4-4 4-4-1.8-4-4 1.8-4 4-4z" strokeWidth="1" />
      {/* Stem + leaf */}
      <path d="M16 4c0-3 2.5-5 5-5" strokeWidth="1" />
      <path d="M21 2c-2 2-3 5-2 7" strokeWidth="1" />
    </svg>
  ),
  Floral: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Stylized flower (5 petals) */}
      <circle cx="16" cy="16" r="3" />
      <g strokeWidth="1.2">
        <path d="M16 3c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4" />
        <path d="M29 16c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4" />
        <path d="M16 29c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4" />
        <path d="M3 16c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4" />
        <path d="M7 7c1.6-1.6 4.2-1.6 5.8 0s1.6 4.2 0 5.8" />
        <path d="M25 7c-1.6-1.6-4.2-1.6-5.8 0s-1.6 4.2 0 5.8" />
        <path d="M7 25c1.6 1.6 4.2 1.6 5.8 0s1.6-4.2 0-5.8" />
        <path d="M25 25c-1.6 1.6-4.2 1.6-5.8 0s-1.6-4.2 0-5.8" />
      </g>
    </svg>
  ),
  Amadeirado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Tree rings / wood grain */}
      <path d="M16 3v26" />
      <path d="M16 26c-5 0-9-3-9-7s4-7 9-7 9 3 9 7-4 7-9 7" strokeWidth="1" />
      <path d="M16 22c-4 0-7-2.5-7-5s3-5 7-5 7 2.5 7 5-3 5-7 5" strokeWidth="1" />
      <path d="M16 18c-3 0-5-2-5-4s2-4 5-4 5 2 5 4-2 4-5 4" strokeWidth="1" />
      <path d="M16 14c-2 0-3.5-1.5-3.5-3s1.5-3 3.5-3 3.5 1.5 3.5 3-1.5 3-3.5 3" strokeWidth="1" />
      <circle cx="16" cy="10" r="2" strokeWidth="1" />
    </svg>
  ),
  Doce: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Vanilla pod / gourmand */}
      <path d="M8 24c0-5 4-9 9-9s9 4 9 9" />
      <path d="M17 24c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" strokeWidth="1" />
      <path d="M12 24c0-2 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5" strokeWidth="1" />
      {/* Seeds */}
      <circle cx="12" cy="22" r="1" fill="currentColor" />
      <circle cx="20" cy="22" r="1" fill="currentColor" />
      <circle cx="16" cy="18" r="1" fill="currentColor" />
    </svg>
  ),
  Âmbar: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Amber resin drop / crystal */}
      <path d="M16 4L6 14v10c0 3 2 5 5 5h10c3 0 5-2 5-5V14L16 4z" />
      <path d="M16 8v12" strokeWidth="1" />
      <path d="M10 14h12" strokeWidth="1" />
      <path d="M11 17h10" strokeWidth="0.8" />
      <circle cx="16" cy="11" r="2" strokeWidth="1" fill="none" />
    </svg>
  ),
  Aromático: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Herb sprig (lavender/rosemary) */}
      <path d="M16 28V10" />
      <path d="M16 14c-4 0-6-3-6-5s2-5 6-5 6 3 6 5-2 5-6 5" strokeWidth="1" />
      <path d="M16 18c-3 0-4.5-2-4.5-4s1.5-4 4.5-4 4.5 2 4.5 4-1.5 4-4.5 4" strokeWidth="1" />
      <path d="M16 22c-2 0-3-1.5-3-3s1-3 3-3 3 1.5 3 3-1 3-3 3" strokeWidth="1" />
      {/* Buds */}
      <circle cx="10" cy="14" r="1.5" fill="currentColor" />
      <circle cx="22" cy="14" r="1.5" fill="currentColor" />
      <circle cx="13" cy="20" r="1" fill="currentColor" />
      <circle cx="19" cy="20" r="1" fill="currentColor" />
    </svg>
  ),
  Especiado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Peppercorn / spice cluster */}
      <circle cx="16" cy="16" r="10" strokeWidth="1" />
      <circle cx="16" cy="16" r="5" strokeWidth="1" />
      {/* Peppercorns */}
      <circle cx="16" cy="10" r="2" fill="currentColor" />
      <circle cx="10" cy="16" r="2" fill="currentColor" />
      <circle cx="22" cy="16" r="2" fill="currentColor" />
      <circle cx="16" cy="22" r="2" fill="currentColor" />
      <circle cx="12" cy="11" r="1.5" fill="currentColor" />
      <circle cx="20" cy="11" r="1.5" fill="currentColor" />
      <circle cx="12" cy="21" r="1.5" fill="currentColor" />
      <circle cx="20" cy="21" r="1.5" fill="currentColor" />
    </svg>
  ),
  Aquático: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Wave / water drop */}
      <path d="M16 4c-6 0-10 4-10 9s4 9 10 9 10-4 10-9-4-9-10-9z" />
      <path d="M16 8c-3 0-5 2-5 5s2 5 5 5 5-2 5-5-2-5-5-5" strokeWidth="1" />
      <path d="M16 12c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5" strokeWidth="1" />
      {/* Splash */}
      <path d="M16 4c-2 3-3 6-2 9" strokeWidth="1" strokeLinecap="round" />
    </svg>
  ),
  Verde: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Leaf / galbanum */}
      <path d="M16 4c-5 5-5 15 0 20s15-5 20-20-5-15-20-20z" />
      <path d="M16 4l10 10" strokeWidth="1" />
      <path d="M6 24l10-10" strokeWidth="1" />
      <path d="M11 19l5-5" strokeWidth="1" />
      <path d="M16 14l5-5" strokeWidth="1" />
      <path d="M21 9l5-5" strokeWidth="1" />
    </svg>
  ),
  Fumado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Incense smoke swirls */}
      <path d="M16 28c0-3 2-5 5-5s5 2 5 5" strokeWidth="1" />
      <path d="M16 24c0-2.5 3-4.5 6-4.5s6 2 6 4.5" strokeWidth="1" />
      <path d="M16 20c0-2 4-3.5 7-3.5s7 1.5 7 3.5" strokeWidth="1" />
      <path d="M16 16c0-1.5 5-2.5 8-2.5s8 1 8 2.5" strokeWidth="1" />
      {/* Incense stick */}
      <path d="M16 28v-22" strokeWidth="2" />
      <circle cx="16" cy="6" r="2" fill="currentColor" />
    </svg>
  ),
};

type PerfumeNotesProps = {
  notes: PerfumeNotesGrouped;
  liquidColor: string;
};

export default function PerfumeNotes({ notes, liquidColor }: PerfumeNotesProps) {
  const visible = TIERS.filter((tier) => notes[tier.type].length > 0);

  if (visible.length === 0) return null;

  return (
    <div className="mt-8 space-y-6">
      {visible.map((tier, tierIndex) => {
        return (
          <div
            key={tier.type}
            className="animate-reveal"
            style={{ animationDelay: `${80 + tierIndex * 60}ms` }}
          >
            <div className="flex items-baseline gap-3 mb-2">
              <span className="text-caption text-gray-400">{tier.title}</span>
              <span className="text-caption text-gray-500">{tier.subtitle}</span>
            </div>
            <ul className="flex flex-wrap gap-2" role="list" aria-label={`${tier.title}: ${notes[tier.type].length} notas`}>
              {notes[tier.type].map((note) => {
                const categoryColor = CATEGORY_COLORS[note.category as keyof typeof CATEGORY_COLORS] || "#b9bcc2";
                const Icon = CATEGORY_ICONS[note.category];
                return (
                  <li
                    key={note.id}
                    title={note.category}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-colors cursor-default"
                  >
                    {Icon && (
                      <span aria-hidden="true" className="flex-shrink-0" style={{ color: categoryColor }}>
                        {Icon}
                      </span>
                    )}
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: categoryColor }} />
                    {note.name}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}