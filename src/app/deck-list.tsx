import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { cardCount, emptyState } from "./ui";

export async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return (
      <p className={emptyState}>
        No decks yet. Name your first deck above to start.
      </p>
    );
  }

  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {decks.map((deck) => (
        <li
          key={deck.id}
          data-depth={Math.min(deck.card_count, 2)}
          className="stacked mb-3 mr-3 rounded-2xl"
        >
          <Link
            href={`/decks/${deck.id}`}
            className="lift flex min-h-32 flex-col justify-between gap-4 rounded-2xl border border-line bg-card p-5 shadow-(--shadow-soft)"
          >
            <span className="font-card text-xl leading-snug break-words">{deck.name}</span>
            <span className="text-sm text-muted">
              {cardCount(deck.card_count)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
