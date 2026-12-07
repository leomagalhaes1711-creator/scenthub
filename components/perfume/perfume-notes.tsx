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
// Stroke 1.25, viewBox 0 0 32 32 para detalhe refinado, renderizado em 14x14
// Estilo: linha fina, formas geométricas limpas, negativo/positivo equilibrado
const CATEGORY_ICONS: Record<NoteCategory, React.ReactNode> = {
  Cítrico: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Citrus cross-section: outer ring, segments, center */}
      <circle cx="16" cy="16" r="13.5" strokeWidth="0.75" />
      <path d="M16 3v26M3 16h26" strokeWidth="0.75" />
      <circle cx="16" cy="16" r="5.5" strokeWidth="0.75" />
      <path d="M16 9.5v13M9.5 16h13" strokeWidth="0.75" />
    </svg>
  ),
  Frutado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Pear silhouette with stem - clean fruit outline */}
      <path d="M16 5c-5.5 0-10 4.5-10 10s4.5 10 10 10 10-4.5 10-10-4.5-10-10-10z" />
      <path d="M16 9c2.75 0 5 2.25 5 5s-2.25 5-5 5-5-2.25-5-5 2.25-5 5-5z" strokeWidth="0.75" />
      {/* Stem + leaf */}
      <path d="M16 5c0-2.5 1.8-4.5 4-4.5" strokeWidth="0.75" />
      <path d="M20 3.5c-1.5 1.5-2.5 3.5-1.5 5.5" strokeWidth="0.75" />
    </svg>
  ),
  Floral: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* 5-petal flower - editorial style */}
      <circle cx="16" cy="16" r="2.5" strokeWidth="0.75" />
      <g strokeWidth="1">
        {/* 4 cardinal petals */}
        <ellipse cx="16" cy="5" rx="3" ry="5" />
        <ellipse cx="27" cy="16" rx="5" ry="3" />
        <ellipse cx="16" cy="27" rx="3" ry="5" />
        <ellipse cx="5" cy="16" rx="5" ry="3" />
        {/* 4 diagonal petals (subtle) */}
        <ellipse cx="10.5" cy="10.5" rx="2.5" ry="4" transform="rotate(45 10.5 10.5)" strokeWidth="0.6" opacity="0.5" />
        <ellipse cx="21.5" cy="10.5" rx="2.5" ry="4" transform="rotate(-45 21.5 10.5)" strokeWidth="0.6" opacity="0.5" />
        <ellipse cx="21.5" cy="21.5" rx="2.5" ry="4" transform="rotate(45 21.5 21.5)" strokeWidth="0.6" opacity="0.5" />
        <ellipse cx="10.5" cy="21.5" rx="2.5" ry="4" transform="rotate(-45 10.5 21.5)" strokeWidth="0.6" opacity="0.5" />
      </g>
    </svg>
  ),
  Amadeirado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Tree rings / wood grain - concentric organic curves */}
      <path d="M16 4v24" strokeWidth="0.75" />
      <path d="M16 27c-5.5 0-9.5-3.5-9.5-8s4-8 9.5-8 9.5 3.5 9.5 8-4 8-9.5 8" strokeWidth="0.75" />
      <path d="M16 23c-4.5 0-7.5-2.5-7.5-5.5s3-5.5 7.5-5.5 7.5 2.5 7.5 5.5-3 5.5-7.5 5.5" strokeWidth="0.6" opacity="0.6" />
      <path d="M16 19c-3.5 0-5.5-2-5.5-4s2-4 5.5-4 5.5 2 5.5 4-2 4-5.5 4" strokeWidth="0.6" opacity="0.5" />
      <path d="M16 15c-2.5 0-4-1.5-4-3.5s1.5-3.5 4-3.5 4 1.5 4 3.5-1.5 3.5-4 3.5" strokeWidth="0.5" opacity="0.4" />
      <circle cx="16" cy="11" r="1.5" strokeWidth="0.75" />
    </svg>
  ),
  Doce: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Vanilla pod - elegant curved form with seed details */}
      <path d="M8 25c0-6 4.5-10 9.5-10s9.5 4 9.5 10" />
      <path d="M17.5 25c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5" strokeWidth="0.6" opacity="0.5" />
      <path d="M12.5 25c0-3 2-4.5 4-4.5s4 1.5 4 4.5" strokeWidth="0.5" opacity="0.4" />
      {/* Seeds as tiny dots */}
      <circle cx="12" cy="23" r="0.9" fill="currentColor" />
      <circle cx="20" cy="23" r="0.9" fill="currentColor" />
      <circle cx="16" cy="19" r="0.9" fill="currentColor" />
      <circle cx="14" cy="26" r="0.7" fill="currentColor" opacity="0.6" />
      <circle cx="18" cy="26" r="0.7" fill="currentColor" opacity="0.6" />
    </svg>
  ),
  Âmbar: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Amber resin drop / crystal facet */}
      <path d="M16 4L6.5 14v10c0 3.5 2.5 6 5.5 6h7c3 0 5.5-2.5 5.5-5.5V14L16 4z" />
      <path d="M16 8.5v11" strokeWidth="0.6" opacity="0.5" />
      <path d="M10.5 14.5h11" strokeWidth="0.5" opacity="0.4" />
      <path d="M11.5 18h9" strokeWidth="0.4" opacity="0.3" />
      <circle cx="16" cy="11.5" r="2" strokeWidth="0.6" fill="none" />
    </svg>
  ),
  Aromático: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Herb sprig - lavender/rosemary stem with buds */}
      <path d="M16 28V8" />
      <path d="M16 15c-4.5 0-7-3-7-5.5s2.5-5.5 7-5.5 7 3 7 5.5-2.5 5.5-7 5.5" strokeWidth="0.6" opacity="0.5" />
      <path d="M16 19c-3.5 0-5.5-2-5.5-4s2-4 5.5-4 5.5 2 5.5 4-2 4-5.5 4" strokeWidth="0.5" opacity="0.4" />
      <path d="M16 23c-2.5 0-3.5-1.5-3.5-3.5s1-3.5 3.5-3.5 3.5 1.5 3.5 3.5-1 3.5-3.5 3.5" strokeWidth="0.4" opacity="0.3" />
      {/* Buds - small filled circles */}
      <circle cx="10" cy="14.5" r="1.3" fill="currentColor" />
      <circle cx="22" cy="14.5" r="1.3" fill="currentColor" />
      <circle cx="13" cy="20" r="0.9" fill="currentColor" />
      <circle cx="19" cy="20" r="0.9" fill="currentColor" />
    </svg>
  ),
  Especiado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Peppercorn cluster - scattered spheres */}
      <circle cx="16" cy="16" r="10.5" strokeWidth="0.6" opacity="0.4" />
      <circle cx="16" cy="16" r="5.5" strokeWidth="0.6" opacity="0.5" />
      {/* Main peppercorns */}
      <circle cx="16" cy="9" r="2.2" fill="currentColor" />
      <circle cx="9.5" cy="16" r="2.2" fill="currentColor" />
      <circle cx="22.5" cy="16" r="2.2" fill="currentColor" />
      <circle cx="16" cy="23" r="2.2" fill="currentColor" />
      {/* Secondary smaller peppercorns */}
      <circle cx="11.5" cy="11" r="1.3" fill="currentColor" opacity="0.7" />
      <circle cx="20.5" cy="11" r="1.3" fill="currentColor" opacity="0.7" />
      <circle cx="11.5" cy="21" r="1.3" fill="currentColor" opacity="0.7" />
      <circle cx="20.5" cy="21" r="1.3" fill="currentColor" opacity="0.7" />
    </svg>
  ),
  Aquático: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Water drop with internal wave */}
      <path d="M16 4c-6.5 0-11 4.5-11 10s4.5 10 11 10 11-4.5 11-10-4.5-10-11-10z" />
      <path d="M16 8.5c-3.5 0-6 2.5-6 5.5s2.5 5.5 6 5.5 6-2.5 6-5.5-2.5-5.5-6-5.5" strokeWidth="0.6" opacity="0.5" />
      <path d="M16 13c-2 0-3 1.5-3 3.5s1 3.5 3 3.5 3-1.5 3-3.5-1-3.5-3-3.5" strokeWidth="0.5" opacity="0.4" />
      {/* Rising bubble/splash */}
      <path d="M16 4.5c-1.5 2.5-2.5 5-1.5 7.5" strokeWidth="0.75" strokeLinecap="round" />
      <circle cx="17" cy="10" r="0.8" fill="currentColor" opacity="0.6" />
    </svg>
  ),
  Verde: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Leaf with central vein - galbanum/viola leaf */}
      <path d="M16 4c-5.5 5.5-5.5 16 0 21.5s16-5.5 21.5-21.5-5.5-16-21.5-21.5z" />
      {/* Central vein */}
      <path d="M16 4.5l10.5 10.5" strokeWidth="0.6" opacity="0.5" />
      <path d="M5.5 27l10.5-10.5" strokeWidth="0.6" opacity="0.5" />
      {/* Secondary veins */}
      <path d="M10.5 21l5-5" strokeWidth="0.4" opacity="0.3" />
      <path d="M15.5 16l5-5" strokeWidth="0.4" opacity="0.3" />
      <path d="M20.5 11l5-5" strokeWidth="0.4" opacity="0.3" />
    </svg>
  ),
  Fumado: (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
      {/* Incense smoke - elegant ascending swirls */}
      <path d="M16 28c0-3.5 2.5-6 6-6s6 2.5 6 6" strokeWidth="0.75" opacity="0.7" />
      <path d="M16 24c0-3 3.5-5.5 7-5.5s7 2.5 7 5.5" strokeWidth="0.6" opacity="0.5" />
      <path d="M16 20c0-2.5 4.5-4 8-4s8 1.5 8 4" strokeWidth="0.5" opacity="0.4" />
      <path d="M16 16c0-2 5.5-3 9-3s9 1 9 3" strokeWidth="0.4" opacity="0.3" />
      {/* Incense stick */}
      <path d="M16 28V6" strokeWidth="1.5" />
      <circle cx="16" cy="5" r="2" fill="currentColor" />
      <circle cx="16" cy="5" r="1" strokeWidth="0.5" fill="none" />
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