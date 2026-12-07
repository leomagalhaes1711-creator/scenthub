import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import PerfumesContentClient from "@/components/perfume/PerfumesContentClient";
import SearchBar from "@/components/ui/search-bar";
import FilterSidebar from "@/components/perfume/filter-sidebar";
import {
  searchPerfumesFiltered,
  getBrands,
  type PerfumeFilters,
} from "@/lib/queries/perfumes";
import type { NoteCategory } from "@/types/note";

type PerfumesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function PerfumesPage({ searchParams }: PerfumesPageProps) {
  return (
    <Suspense
      fallback={
        <div className="container-page px-6 py-20">
          <p className="text-center text-gray-500">A carregar perfumes...</p>
        </div>
      }
    >
      <PerfumesContent searchParams={searchParams} />
    </Suspense>
  );
}

// Converte parâmetros de string (URL) para os tipos corretos
function parseFilters(raw: Record<string, string | string[] | undefined>): PerfumeFilters {
  const get = (key: string) => {
    const v = raw[key];
    return Array.isArray(v) ? v[0] : v;
  };

  return {
    q: get("q"),
    category: get("category") as PerfumeFilters["category"],
    brand: get("brand"),
    yearFrom: get("yearFrom") ? Number(get("yearFrom")) : undefined,
    yearTo: get("yearTo") ? Number(get("yearTo")) : undefined,
    minRating: get("minRating") ? Number(get("minRating")) : undefined,
    sort: get("sort") as PerfumeFilters["sort"],
  };
}

function parseViewMode(raw: Record<string, string | string[] | undefined>): "shelf" | "record" | "shelf-interactive" {
  const view = raw["view"];
  const viewStr = Array.isArray(view) ? view[0] : view;
  if (viewStr === "record") return "record";
  if (viewStr === "shelf-interactive") return "shelf-interactive";
  return "shelf";
}

async function PerfumesContent({ searchParams }: PerfumesPageProps) {
  const rawFilters = await searchParams;
  const filters = parseFilters(rawFilters);
  const viewMode = parseViewMode(rawFilters);
  const [results, brands] = await Promise.all([
    searchPerfumesFiltered(filters),
    getBrands(),
  ]);

  // Para o FilterSidebar, usa os valores raw (strings)
  const getFirst = (v: string | string[] | undefined) =>
    Array.isArray(v) ? v[0] : v;

  const sidebarFilters = {
    q: getFirst(rawFilters.q),
    category: getFirst(rawFilters.category) as NoteCategory | undefined,
    brand: getFirst(rawFilters.brand),
    yearFrom: getFirst(rawFilters.yearFrom),
    yearTo: getFirst(rawFilters.yearTo),
    minRating: getFirst(rawFilters.minRating),
    sort: getFirst(rawFilters.sort),
  };

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const hasFilters = Object.keys(filters).some(
    (k) => k !== "q" && filters[k as keyof PerfumeFilters],
  );

  return (
    <main className="container-page px-6 py-12">
      <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
        {/* Sidebar de filtros */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <FilterSidebar brands={brands} currentFilters={sidebarFilters} />
        </aside>

        {/* Conteúdo principal */}
        <div className="mt-6 lg:mt-0">
          <header className="mb-8">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-black md:text-5xl">
              {filters.q ? `Resultados para "${filters.q}"` : "Todos os perfumes"}
            </h1>
            <p className="mt-2 text-gray-500">
              {results.length}{" "}
              {results.length === 1 ? "perfume encontrado" : "perfumes encontrados"}
              {hasFilters && (
                <span className="ml-2 text-small font-medium text-gray-400">(filtrado)</span>
              )}
            </p>
          </header>

          <div className="mb-6 lg:hidden">
            <SearchBar defaultValue={filters.q ?? ""} />
          </div>

          <PerfumesContentClient
            perfumes={results}
            isLoggedIn={Boolean(user)}
            hasFilters={hasFilters}
            initialViewMode={viewMode}
          />
        </div>
      </div>
    </main>
  );
}