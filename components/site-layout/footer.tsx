"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Footer() {
  const [year, setYear] = useState<number>(() => {
    if (typeof window !== "undefined") {
      return new Date().getFullYear();
    }
    return 2026;
  });

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-gray-200 bg-gray-50" role="contentinfo">
      <div className="container-page py-12 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-2xl font-semibold text-black">
              PARFYMER
            </p>
            <p className="mt-2 text-small text-gray-500">
              Projeto de estudo, sem fins comerciais. As marcas e os nomes dos
              perfumes pertencem aos seus respectivos donos.
            </p>
          </div>

          <nav className="flex flex-col gap-3 md:flex-row md:gap-6 md:items-center" aria-label="Navegação do rodapé">
            <Link
              href="/perfumes"
              className="text-small text-gray-500 hover:text-black underline underline-offset-2 transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded px-1 -mx-1"
            >
              Perfumes
            </Link>
            <Link
              href="/favorites"
              className="text-small text-gray-500 hover:text-black underline underline-offset-2 transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded px-1 -mx-1"
            >
              Favoritos
            </Link>
            <Link
              href="/login"
              className="text-small text-gray-500 hover:text-black underline underline-offset-2 transition-colors focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded px-1 -mx-1"
            >
              Entrar
            </Link>
          </nav>

          <p className="text-caption text-gray-400 text-center md:text-right">
            © {year} PARFYMER. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}