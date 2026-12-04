import { CATEGORY_COLORS } from "@/lib/liquid";
import type { NoteType, PerfumeNotesGrouped } from "@/types/note";

const TIERS: {
  type: NoteType;
  title: string;
  subtitle: string;
}[] = [
  { type: "top", title: "Topo", subtitle: "Primeiros 15 min" },
  { type: "heart", title: "Coração", subtitle: "2 a 4 h" },
  { type: "base", title: "Base", subtitle: "6 h +" },
];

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
                return (
                  <li
                    key={note.id}
                    title={note.category}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-colors cursor-default"
                  >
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