import { Suspense } from "react";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      <section>
        <h2 className="mb-2 text-lg font-semibold">Your decks</h2>
        <Suspense fallback={<p className="text-zinc-600">Loading decks...</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
