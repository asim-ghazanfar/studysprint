import Link from "next/link";
import { notFound } from "next/navigation";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { studyOrder } from "@/lib/leitner";
import { link } from "../../../ui";
import { StudySession } from "./study-session";

export async function StudyLoader({ id }: { id: string }) {
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = studyOrder(await listCards(deck.id));

  return (
    <>
      <Link href={`/decks/${deck.id}`} className={`${link} self-start text-sm`}>
        Back to {deck.name}
      </Link>
      {cards.length === 0 ? (
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold">Add some cards first</h1>
          <p className="text-muted">
            This deck is empty.{" "}
            <Link href={`/decks/${deck.id}`} className={link}>
              Go to the deck
            </Link>{" "}
            to write your first card.
          </p>
        </div>
      ) : (
        <StudySession
          deckId={deck.id}
          deckName={deck.name}
          cards={cards.map(({ id, front, back }) => ({ id, front, back }))}
        />
      )}
    </>
  );
}
