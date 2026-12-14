"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { afterAnswer, type Answer } from "@/lib/leitner";
import { buttonPrimary, buttonSoft, cardCount, errorText, link, panel } from "../../../ui";
import { answerCard } from "./actions";
import { FlashCard } from "./flash-card";

export type SessionCard = { id: string; front: string; back: string };

export function StudySession({
  deckId,
  deckName,
  cards: initialCards,
}: {
  deckId: string;
  deckName: string;
  cards: SessionCard[];
}) {
  // The queue lives only in this component: saving an answer re-renders the page
  // on the server with re-sorted cards, which must not reshuffle this session.
  const [queue, setQueue] = useState(() =>
    initialCards.map((card) => ({ ...card, secondTry: false })),
  );
  const [answered, setAnswered] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (queue.length === 0) {
    return (
      <section className={`${panel} flex flex-col items-start gap-4 px-6 py-10 sm:px-12`}>
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-accent-tint text-2xl text-accent">
          ✓
        </span>
        <h1 className="text-3xl font-bold">Done</h1>
        <p className="max-w-prose text-lg text-muted">
          You studied {initialCards.length === 1 ? "the only card" : `all ${cardCount(initialCards.length)}`} in {deckName}. Cards you missed are back in
          box 1, so they come first next time.
        </p>
        <div className="flex flex-wrap items-center gap-4">
          {/* Full reload: starts a fresh session ordered by the newly saved boxes. */}
          <button onClick={() => window.location.reload()} className={buttonPrimary}>
            Study again
          </button>
          <Link href={`/decks/${deckId}`} className={link}>
            Back to deck
          </Link>
        </div>
      </section>
    );
  }

  const card = queue[0];
  const total = answered + queue.length;

  function answer(value: Answer) {
    setError(null);
    startTransition(async () => {
      // Only the first answer moves the box; a second try is practice only.
      if (!card.secondTry) {
        const result = await answerCard(card.id, value);
        if (!result.ok) {
          setError(result.error);
          return;
        }
      }
      setFlipped(false);
      setAnswered((n) => n + 1);
      setQueue((q) => afterAnswer(q, value));
    });
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <h1 className="truncate text-2xl font-bold">{deckName}</h1>
          <p className="shrink-0 text-muted">
            Card {answered + 1} of {total}
          </p>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-accent-tint" aria-hidden="true">
          <div
            className="h-full bg-accent transition-[width]"
            style={{ width: `${(answered / total) * 100}%` }}
          />
        </div>
      </div>

      {card.secondTry && (
        <p className="-mb-3 self-start rounded-full bg-blush px-3 py-1 text-sm font-bold text-clay-dark">
          Second try
        </p>
      )}

      <FlashCard
        key={`${card.id}-${card.secondTry}`}
        front={card.front}
        back={card.back}
        flipped={flipped}
        remaining={queue.length - 1}
        onFlip={() => setFlipped((f) => !f)}
      />

      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => answer("wrong")} disabled={pending} className={`${buttonSoft} min-h-14 text-lg`}>
            Missed it
          </button>
          <button onClick={() => answer("right")} disabled={pending} className={`${buttonPrimary} min-h-14 text-lg`}>
            Got it
          </button>
        </div>
      ) : (
        <p className="min-h-14 text-center text-muted">Tap the card to see the answer.</p>
      )}

      {error && (
        <p role="alert" className={errorText}>
          {error}
        </p>
      )}
    </section>
  );
}
