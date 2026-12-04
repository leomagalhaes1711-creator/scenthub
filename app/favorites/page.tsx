import { Suspense } from "react";
import PerfumeCard from "@/components/perfume/perfume-card";
import PerfumeSection from "@/components/perfume/perfume-section";
import { requireUser } from "@/lib/auth/require-user";
import { getUserFavorites } from "@/lib/queries/favorites";

export default function FavoritesPage() {
  return (
    <Suspense
      fallback={
        <p className="container-page px-6 py-20 text-center text-gray-500">
          Carregando favoritos...
        </p>
      }
    >
      <FavoritesContent />
    </Suspense>
  );
}

async function FavoritesContent() {
  const { user } = await requireUser();

  const favorites = await getUserFavorites(user.id);

  return (
    <main className="container-page px-6 py-12">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-black md:text-5xl">
        Meus favoritos
      </h1>
      <p className="mt-2 text-gray-500">
        {favorites.length}{" "}
        {favorites.length === 1 ? "perfume guardado" : "perfumes guardados"}
      </p>

      {favorites.length > 0 ? (
        <PerfumeSection
          title=""
          perfumes={favorites}
          href=""
          emptyMessage="Ainda não tem perfumes guardados."
          isLoggedIn={true}
        />
      ) : (
        <div className="mt-16 text-center">
          <p className="font-display text-2xl text-black">Ainda não tem favoritos</p>
          <p className="mt-2 text-gray-500">
            Navegue pelos perfumes e clique no coração para guardar os seus preferidos.
          </p>
        </div>
      )}
    </main>
  );
}