import { Suspense } from "react";
import Link from "next/link";
import PerfumeCard from "@/components/perfume/perfume-card";
import ProfileForm from "@/components/profile/profile-form";
import { requireUser } from "@/lib/auth/require-user";
import { getUserFavorites } from "@/lib/queries/favorites";

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <p className="container-page px-6 py-20 text-center text-gray-500">
          Carregando perfil...
        </p>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  const { supabase, user } = await requireUser();

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("username")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(`Erro ao carregar o perfil: ${error.message}`);
  }

  const favorites = await getUserFavorites(user.id);
  const recentFavorites = favorites.slice(0, 4);

  const memberSince = new Date(user.created_at).toLocaleDateString("pt-PT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="container-page px-6 py-12 max-w-3xl">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-black md:text-5xl">
        Meu perfil
      </h1>
      <p className="mt-2 text-gray-500">Membro desde {memberSince}</p>

      <section className="mt-10 rounded-2xl border border-gray-200 bg-white p-8">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-black">
          Dados da conta
        </h2>

        <dl className="mt-6">
          <dt className="text-xs uppercase tracking-widest text-gray-500">
            Email
          </dt>
          <dd className="mt-1 text-black">{user.email}</dd>
        </dl>

        <div className="mt-6 border-t border-gray-200 pt-6">
          <ProfileForm
            userId={user.id}
            initialUsername={profile?.username ?? ""}
          />
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-black">
            Meus favoritos
            <span className="ml-2 text-lg font-normal text-gray-500">({favorites.length})</span>
          </h2>
          <Link
            href="/favorites"
            className="text-small font-medium text-black underline underline-offset-2 transition hover:text-gray-500"
          >
            Ver todos
          </Link>
        </div>

        {recentFavorites.length > 0 ? (
          <div className="mt-6 grid-perfumes">
            {recentFavorites.map((perfume) => (
              <PerfumeCard key={perfume.id} perfume={perfume} isLoggedIn={true} />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-gray-500 text-center py-8">
            Ainda não tem favoritos.{" "}
            <Link href="/perfumes" className="underline underline-offset-2 hover:text-black">
              Explore os perfumes
            </Link>{" "}
            e guarde os seus preferidos.
          </p>
        )}
      </section>
    </main>
  );
}