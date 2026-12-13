import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { AddCardForm } from "./add-card-form";

export async function DeckDetails({ id }: { id: string }) {
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <>
      <h1 className="text-3xl font-bold">{deck.name}</h1>
      <Link
        href={`/decks/${deck.id}/study`}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
      >
        Study this deck
      </Link>
      <AddCardForm deckId={deck.id} />
      <section>
        <h2 className="mb-2 text-lg font-semibold">Cards ({cards.length})</h2>
        {cards.length === 0 ? (
          <p className="text-zinc-600">No cards yet. Add your first one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li key={card.id} className="rounded border border-zinc-200 px-3 py-2">
                <p className="font-medium">{card.front}</p>
                <p className="text-zinc-600">{card.back}</p>
                <p className="text-xs text-zinc-500">Box {card.box}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
