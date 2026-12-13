import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { studyOrder } from "@/lib/leitner";
import { StudySession } from "./study-session";

export async function StudyLoader({ id }: { id: string }) {
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = studyOrder(await listCards(deck.id));

  return (
    <>
      <h1 className="text-3xl font-bold">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <p className="text-zinc-600">
          Add some cards first.{" "}
          <Link href={`/decks/${deck.id}`} className="underline">
            Go to the deck
          </Link>
        </p>
      ) : (
        <StudySession
          deckId={deck.id}
          cards={cards.map(({ id, front, back }) => ({ id, front, back }))}
        />
      )}
    </>
  );
}
