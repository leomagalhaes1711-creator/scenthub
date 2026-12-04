"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export default function SearchBar({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const [query, setQuery] = useState(defaultValue);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/perfumes?q=${encodeURIComponent(term)}` : "/perfumes");
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full max-w-xl items-center gap-2 rounded-full border border-gray-200 bg-white p-1.5 shadow-sm transition focus-within:border-gray-300 focus-within:shadow-md"
    >
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Pesquise por perfume ou marca..."
        aria-label="Pesquisar perfumes"
        className="min-w-0 flex-1 bg-transparent px-4 py-2 text-black placeholder:text-gray-400 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-full bg-black px-6 py-2 text-sm font-medium text-white transition hover:bg-gray-800"
      >
        Pesquisar
      </button>
    </form>
  );
}