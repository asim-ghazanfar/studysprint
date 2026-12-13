"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import type { Answer } from "@/lib/leitner";
import { answerCard } from "./actions";

export type SessionCard = { id: string; front: string; back: string };

export function StudySession({ deckId, cards: initialCards }: { deckId: string; cards: SessionCard[] }) {
  // Freeze the order for the whole session: saving an answer re-renders the page
  // on the server with re-sorted cards, which must not reshuffle this session.
  const [cards] = useState(initialCards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (index >= cards.length) {
    return (
      <section className="flex flex-col gap-4">
        <h2 className="text-2xl font-bold">Done</h2>
        <p className="text-zinc-600">You studied all {cards.length} cards in this deck.</p>
        <div className="flex gap-4">
          {/* Full reload: starts a fresh session ordered by the newly saved boxes. */}
          <button onClick={() => window.location.reload()} className="underline">
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className="underline">Back to deck</Link>
        </div>
      </section>
    );
  }

  const card = cards[index];

  function answer(value: Answer) {
    setError(null);
    startTransition(async () => {
      const result = await answerCard(card.id, value);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setFlipped(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <section className="flex flex-col gap-4">
      <p className="text-sm text-zinc-600">
        Card {index + 1} of {cards.length}
      </p>
      <div className="rounded border border-zinc-300 p-6">
        <p className="text-xs uppercase text-zinc-500">{flipped ? "Back" : "Front"}</p>
        <p className="text-xl">{flipped ? card.back : card.front}</p>
      </div>
      {!flipped ? (
        <button
          onClick={() => setFlipped(true)}
          className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={() => answer("right")}
            disabled={pending}
            className="rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Got it
          </button>
          <button
            onClick={() => answer("wrong")}
            disabled={pending}
            className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </section>
  );
}
