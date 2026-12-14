import Link from "next/link";
import { Suspense } from "react";
import { link, page } from "../../ui";
import { DeckDetails } from "./deck-details";

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className={page}>
      <Link href="/" className={`${link} self-start text-sm`}>
        All decks
      </Link>
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
        {params.then(({ id }) => (
          <DeckDetails id={id} />
        ))}
      </Suspense>
    </main>
  );
}
