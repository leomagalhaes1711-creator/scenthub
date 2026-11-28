"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import PerfumeBottle from "@/components/perfume/perfume-bottle";
import { getBottleVariant, CATEGORY_COLORS } from "@/lib/liquid";
import type { HeroItem } from "@/types/hero";

export default function HeroStage({ items }: { items: HeroItem[] }) {
  const [index, setIndex] = useState(0);
  const total = items.length;
  const [mounted, setMounted] = useState(false);

  const go = useCallback(
    (step: number) => {
      setIndex((current) => (current + step + total) % total);
    },
    [total],
  );

  // Navegação por teclado
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        return;
      }
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [go]);

  // Evita flash de layout no SSR
  useEffect(() => setMounted(true), []);

  if (total === 0 || !mounted) {
    return null;
  }

  const { perfume, notes } = items[index];
  const hasPhoto = Boolean(perfume.imageUrl);

  return (
    <section
      className="relative isolate overflow-hidden motion-reduce:transition-none transition-colors duration-500 ease-out bg-white"
      aria-roledescription="carousel"
      aria-label="Perfumes em destaque"
      role="region"
      style={{ minHeight: "calc(100svh - 72px)" }}
    >
      {/* Botão anterior */}
      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/5 hover:bg-black/10 text-black opacity-40 hover:opacity-100 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        aria-label="Perfume anterior"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Botão próximo */}
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-black/5 hover:bg-black/10 text-black opacity-40 hover:opacity-100 transition-all duration-200 focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white"
        aria-label="Próximo perfume"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Conteúdo principal */}
      <div className="container-page relative flex min-h-[calc(100svh-72px)] flex-col items-center justify-center px-6 py-12 md:flex-row md:items-center md:justify-between md:px-12 md:py-20">
        {/* LADO ESQUERDO: Info - ordem 1 no mobile, 2 no desktop */}
        <div
          key={`info-${perfume.id}`}
          className="flex-1 w-full max-w-xl order-2 md:order-1 animate-reveal"
          style={{ maxWidth: "560px" }}
        >
          {/* Marca + Ano */}
          <p className="text-small font-medium text-gray-500 mb-2">
            {perfume.brand}
            {perfume.releaseYear ? ` · ${perfume.releaseYear}` : ""}
          </p>

          {/* Nome do perfume */}
          <h1 className="text-display-1 text-black mb-6 text-wrap-balance">
            {perfume.name}
          </h1>

          {/* Descrição */}
          {perfume.description && (
            <p className="text-body-lg text-gray-600 mb-8 max-w-md">
              {perfume.description}
            </p>
          )}

          {/* Pirâmide olfativa - minimalista */}
          {notes && (
            <div className="space-y-4" role="list" aria-label="Pirâmide olfativa">
              {[
                { type: "top", label: "Topo", subtitle: "Primeiros 15 min" },
                { type: "heart", label: "Coração", subtitle: "2 a 4 h" },
                { type: "base", label: "Base", subtitle: "6 h +" },
              ].map((tier, tierIndex) => {
                const tierNotes = notes[tier.type as keyof typeof notes];
                if (!tierNotes || tierNotes.length === 0) return null;

                return (
                  <article
                    key={tier.type}
                    className="animate-reveal"
                    style={{ animationDelay: `${80 + tierIndex * 60}ms` }}
                    role="listitem"
                  >
                    <div className="flex items-baseline gap-3 mb-2">
                      <span className="text-caption text-gray-400">{tier.label}</span>
                      <span className="text-caption text-gray-500">{tier.subtitle}</span>
                    </div>
                    <div className="flex flex-wrap gap-2" role="group" aria-label={`${tier.label}: ${tierNotes.length} notas`}>
                      {tierNotes.map((note) => {
                        const categoryColor = CATEGORY_COLORS[note.category as keyof typeof CATEGORY_COLORS] || "#b9bcc2";
                        return (
                          <span
                            key={note.id}
                            title={note.category}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium text-gray-700 bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-colors cursor-default"
                          >
                            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: categoryColor }} />
                            {note.name}
                          </span>
                        );
                      })}
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Contador de navegação */}
          <div className="mt-10 flex items-center justify-start gap-3 opacity-50" aria-hidden="true">
            <span className="text-caption tabular-nums" aria-live="polite">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* LADO DIREITO: Frasco - ordem 2 no mobile, 1 no desktop */}
        <div
          key={`bottle-${perfume.id}`}
          className="flex-1 w-full max-w-md order-1 md:order-2 flex items-end justify-center animate-reveal animate-reveal-delay-1"
          style={{ minHeight: "50vh" }}
        >
          {hasPhoto ? (
            <div className="relative w-full max-w-xs mx-auto aspect-[4/5]" style={{ maxHeight: "520px" }}>
              <Image
                src={perfume.imageUrl!}
                alt={`Frasco do perfume ${perfume.name}`}
                fill
                sizes="(min-width: 768px) 45vw, 90vw"
                priority
                className="object-cover transition-transform duration-500 ease-out"
                style={{ borderRadius: "16px" }}
              />
            </div>
          ) : (
            <div className="animate-fade-in">
              <PerfumeBottle
                color={perfume.liquidColor}
                variant={getBottleVariant(perfume.id)}
                className="w-full h-auto max-w-xs mx-auto"
              />
            </div>
          )}
        </div>
      </div>

      {/* Navegação por teclado */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Perfume {index + 1} de {total}: {perfume.name}
      </div>
    </section>
  );
}