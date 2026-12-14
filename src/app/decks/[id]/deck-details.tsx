import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { BoxMeter } from "../../box-meter";
import { buttonPrimary, heading, panel, subheading } from "../../ui";
import { AddCardForm } from "./add-card-form";

export async function DeckDetails({ id }: { id: string }) {
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(deck.id);

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className={`${heading} break-words`}>{deck.name}</h1>
        <Link href={`/decks/${deck.id}/study`} className={`${buttonPrimary} shrink-0`}>
          Study this deck
        </Link>
      </div>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className={subheading}>
          {cards.length === 1 ? "1 card" : `${cards.length} cards`}
        </h2>
        {cards.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line px-6 py-10 text-center text-muted">
            No cards yet. Write a question and its answer above.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {cards.map((card) => (
              <li
                key={card.id}
                className={`${panel} flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between`}
              >
                <div className="min-w-0">
                  <p className="font-card text-lg break-words">{card.front}</p>
                  <p className="text-muted break-words">{card.back}</p>
                </div>
                <BoxMeter box={card.box} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
