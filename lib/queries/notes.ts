import { cacheLife } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { NoteCategory, NoteType, PerfumeNotesGrouped } from "@/types/note";
import { getMockPerfumeNotesFull } from "@/lib/mock-perfumes";

type PerfumeNoteQueryRow = {
  type: NoteType;
  notes: {
    id: string;
    name: string;
    category: string;
    image_url: string | null;
  } | null;
};

// Devolve as notas de um perfume, separadas em topo, coração e base
// Fallback para mock data se a base de dados estiver vazia ou indisponível
export async function getNotesByPerfumeId(
  perfumeId: string,
): Promise<PerfumeNotesGrouped> {
  "use cache";
  cacheLife("minutes");

  try {
    const supabase = createPublicClient();

    const { data, error } = await supabase
      .from("perfume_notes")
      .select("type, notes(id, name, category, image_url)")
      .eq("perfume_id", perfumeId)
      .order("id");

    if (error) {
      throw new Error(`Erro ao carregar notas: ${error.message}`);
    }

    const grouped: PerfumeNotesGrouped = { top: [], heart: [], base: [] };

    for (const row of data as unknown as PerfumeNoteQueryRow[]) {
      if (row.notes) {
        grouped[row.type].push({
          id: row.notes.id,
          name: row.notes.name,
          category: row.notes.category as NoteCategory,
          imageUrl: row.notes.image_url,
        });
      }
    }

    // Se não houver notas na base de dados, usar mock data
    if (grouped.top.length === 0 && grouped.heart.length === 0 && grouped.base.length === 0) {
      return getMockPerfumeNotesFull(perfumeId);
    }

    return grouped;
  } catch (error) {
    // Fallback para mock data em caso de erro de conexão
    console.warn("Falling back to mock perfume notes:", error);
    return getMockPerfumeNotesFull(perfumeId);
  }
}