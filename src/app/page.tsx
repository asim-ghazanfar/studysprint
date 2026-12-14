import { Suspense } from "react";
import { CreateDeckForm } from "./create-deck-form";
import { DeckList } from "./deck-list";
import { heading, page, subheading } from "./ui";

export default function Home() {
  return (
    <main className={page}>
      <div className="flex max-w-xl flex-col gap-3">
        <h1 className={heading}>What are you studying today?</h1>
        <p className="text-lg text-muted">
          Cards you know move up a box and come back less often. Cards you miss go back to box 1.
        </p>
      </div>
      <CreateDeckForm />
      <section className="flex flex-col gap-4">
        <h2 className={subheading}>Your decks</h2>
        <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
