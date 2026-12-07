"use client";

import Image from "next/image";
import { CATEGORY_COLORS } from "@/lib/liquid";
import type { NoteType, PerfumeNotesGrouped, NoteCategory } from "@/types/note";
import { getNoteImage } from "@/lib/note-images";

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
                const imageUrl = getNoteImage(note.name);
                return (
                  <li
                    key={note.id}
                    title={`${note.name} (${note.category})`}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium text-gray-700 bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-colors cursor-default"
                  >
                    <div className="relative flex-shrink-0 w-7 h-7 rounded-full overflow-hidden border" style={{ borderColor: categoryColor }}>
                      {imageUrl ? (
                        <Image
                          src={imageUrl}
                          alt={note.name}
                          fill
                          className="object-cover"
                          sizes="28px"
                        />
                      ) : (
                        <div className="flex items-center justify-center w-full h-full" style={{ backgroundColor: `${categoryColor}20` }}>
                          <span className="text-xs font-medium" style={{ color: categoryColor }}>
                            {note.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <span className="whitespace-nowrap">{note.name}</span>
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