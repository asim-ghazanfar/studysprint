import Link from "next/link";
import { Suspense } from "react";
import { DeckDetails } from "./deck-details";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-10">
      <Link href="/" className="text-sm text-zinc-600 underline">
        All decks
      </Link>
      <Suspense fallback={<p className="text-zinc-600">Loading deck...</p>}>
        {params.then(({ id }) => (
          <DeckDetails id={id} />
        ))}
      </Suspense>
    </main>
  );
}
