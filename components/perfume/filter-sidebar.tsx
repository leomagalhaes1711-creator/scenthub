"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent, useEffect } from "react";
import { getCategories } from "@/lib/perfume-filters";
import type { NoteCategory } from "@/types/note";

type FilterSidebarProps = {
  brands: string[];
  currentFilters: {
    q?: string;
    category?: NoteCategory;
    brand?: string;
    minRating?: string;
    sort?: string;
  };
};

// Número de itens visíveis antes do "Mostrar mais"
const INITIAL_VISIBLE = 6;

export default function FilterSidebar({ brands, currentFilters }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState(currentFilters);
  const [showMoreCategories, setShowMoreCategories] = useState(false);
  const [showMoreBrands, setShowMoreBrands] = useState(false);

  // Sincroniza com URL ao montar
  useEffect(() => {
    setLocalFilters(currentFilters);
  }, [currentFilters]);

  function handleChange(
    key: keyof typeof localFilters,
    value: string | undefined,
  ) {
    setLocalFilters((prev) => ({
      ...prev,
      [key]: value || undefined,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const params = new URLSearchParams();

    Object.entries(localFilters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });

    router.push(`/perfumes?${params.toString()}`);
    setIsOpen(false);
  }

  function handleClear() {
    router.push("/perfumes");
    setIsOpen(false);
  }

  function handleCheckboxChange(key: string, value: string) {
    setLocalFilters((prev) => {
      const current = prev[key as keyof typeof prev] ?? "";
      const values = current.split(",").filter(Boolean);
      const newValues = values.includes(value)
        ? values.filter((v) => v !== value)
        : [...values, value];
      return { ...prev, [key]: newValues.join(",") || undefined };
    });
  }

  function isChecked(key: string, value: string): boolean {
    const current = localFilters[key as keyof typeof localFilters] ?? "";
    return current.split(",").includes(value);
  }

  const categories = getCategories();
  const hasActiveFilters = Object.values(localFilters).some(Boolean);

  // Itens a mostrar (limitados ou todos)
  const visibleCategories = showMoreCategories ? categories : categories.slice(0, INITIAL_VISIBLE);
  const visibleBrands = showMoreBrands ? brands : brands.slice(0, INITIAL_VISIBLE);
  const hasMoreCategories = categories.length > INITIAL_VISIBLE;
  const hasMoreBrands = brands.length > INITIAL_VISIBLE;

  return (
    <>
      {/* Botão mobile para abrir filtros */}
      <button
        type="button"
        className="lg:hidden w-full mb-6 rounded-xl border border-gray-200 bg-white p-4 text-left transition hover:border-gray-300 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
        onClick={() => setIsOpen(true)}
        aria-expanded={isOpen}
        aria-controls="filter-sidebar"
      >
        <div className="flex items-center gap-2">
          <svg className="h-5 w-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 18a1 1 0 011-1h6a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span className="font-medium text-black">Filtros</span>
          {hasActiveFilters && (
            <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-gray-100 text-black rounded-full">
              {Object.values(localFilters).filter(Boolean).length}
            </span>
          )}
        </div>
      </button>

      {/* Sidebar desktop + mobile drawer */}
      <aside
        id="filter-sidebar"
        className={`fixed inset-0 z-50 lg:static lg:z-auto transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        }`}
        style={{ width: "100%", maxWidth: "320px" }}
        aria-label="Filtros de perfumes"
      >
        {/* Overlay mobile */}
        {isOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/30"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />
        )}

        <div
          className={`relative bg-white lg:border lg:border-gray-200 lg:rounded-xl lg:p-6 ${
            isOpen ? "w-full max-w-sm" : "lg:w-full"
          }`}
          role="complementary"
          aria-label="Filtros de perfumes"
        >
          {/* Header mobile */}
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="font-display text-lg font-semibold text-black">Filtros</h2>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-gray-500 hover:text-black transition focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 rounded"
              aria-label="Fechar filtros"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 lg:p-0 space-y-6">
            {/* Busca */}
            <div>
              <label htmlFor="search" className="sr-only">
                Pesquisar
              </label>
              <input
                id="search"
                name="q"
                type="search"
                value={localFilters.q ?? ""}
                onChange={(e) => handleChange("q", e.target.value)}
                placeholder="Pesquisar perfume ou marca..."
                className="input-base"
              />
            </div>

            {/* Categoria */}
            <FilterSection
              title="Categoria"
              items={visibleCategories}
              hasMore={hasMoreCategories}
              isExpanded={showMoreCategories}
              onToggle={() => setShowMoreCategories(!showMoreCategories)}
              renderItem={(cat) => (
                <label
                  key={cat}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition cursor-pointer ${
                    isChecked("category", cat)
                      ? "bg-black text-white"
                      : "bg-white border border-gray-200 text-black hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={cat}
                    checked={isChecked("category", cat)}
                    onChange={() => handleCheckboxChange("category", cat)}
                    className="sr-only"
                  />
                  {cat}
                </label>
              )}
            />

            {/* Marca */}
            <FilterSection
              title="Marca"
              items={visibleBrands}
              hasMore={hasMoreBrands}
              isExpanded={showMoreBrands}
              onToggle={() => setShowMoreBrands(!showMoreBrands)}
              renderItem={(brand) => (
                <label
                  key={brand}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition cursor-pointer ${
                    isChecked("brand", brand)
                      ? "bg-black text-white"
                      : "bg-white border border-gray-200 text-black hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    value={brand}
                    checked={isChecked("brand", brand)}
                    onChange={() => handleCheckboxChange("brand", brand)}
                    className="sr-only"
                  />
                  {brand}
                </label>
              )}
            />

            {/* Avaliação mínima */}
            <div>
              <h3 className="mb-3 text-small font-medium text-black">Avaliação mínima</h3>
              <div className="flex flex-wrap gap-2">
                {[3, 3.5, 4, 4.5].map((rating) => (
                  <label
                    key={rating}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition cursor-pointer ${
                      localFilters.minRating === String(rating)
                        ? "bg-black text-white"
                        : "bg-white border border-gray-200 text-black hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="minRating"
                      value={String(rating)}
                      checked={localFilters.minRating === String(rating)}
                      onChange={() => handleChange("minRating", String(rating))}
                      className="sr-only"
                    />
                    <span className="flex items-center gap-1 text-yellow-500">★</span>
                    {rating}+
                  </label>
                ))}
              </div>
            </div>

            {/* Ordenação */}
            <div>
              <label htmlFor="sort" className="mb-1.5 block text-small font-medium text-black">
                Ordenar por
              </label>
              <select
                id="sort"
                name="sort"
                value={localFilters.sort ?? "name"}
                onChange={(e) => handleChange("sort", e.target.value)}
                className="input-base"
              >
                <option value="name">Nome (A-Z)</option>
                <option value="rating">Melhor avaliação</option>
                <option value="popular">Mais popular</option>
                <option value="newest">Mais recentes</option>
                <option value="oldest">Mais antigos</option>
              </select>
            </div>

            {/* Ações */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
              <button
                type="submit"
                className="flex-1 btn-primary"
              >
                Aplicar
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex-1 btn-secondary"
                >
                  Limpar
                </button>
              )}
            </div>
          </form>
        </div>
      </aside>
    </>
  );
}

// Componente reutilizável para secções colapsáveis
function FilterSection<T>({
  title,
  items,
  hasMore,
  isExpanded,
  onToggle,
  renderItem,
}: {
  title: string;
  items: T[];
  hasMore: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  renderItem: (item: T) => React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-2 mb-3">
        <h3 className="text-small font-medium text-black">{title}</h3>
        {hasMore && (
          <button
            type="button"
            onClick={onToggle}
            className="text-small font-medium text-black underline underline-offset-2 hover:text-gray-500 transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 rounded px-1 -mx-1"
            aria-expanded={isExpanded}
            aria-controls={`filter-${title.toLowerCase()}`}
          >
            {isExpanded ? "Mostrar menos" : "Mostrar mais"}
          </button>
        )}
      </div>
      <div
        id={`filter-${title.toLowerCase()}`}
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={`${title}: ${items.length} opções`}
      >
        {items.map(renderItem)}
      </div>
    </div>
  );
}