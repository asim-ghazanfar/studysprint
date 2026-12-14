"use client";

import { useState, useTransition } from "react";
import { buttonSoft, cardCount, errorText, panel } from "../../ui";
import { deleteDeck } from "./actions";

export function DeleteDeck({
  deckId,
  deckName,
  cards,
}: {
  deckId: string;
  deckName: string;
  cards: number;
}) {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="self-start text-sm text-muted underline underline-offset-4 hover:text-clay-dark"
      >
        Delete deck
      </button>
    );
  }

  function confirmDelete() {
    setError(null);
    startTransition(async () => {
      const result = await deleteDeck(deckId);
      if (result?.error) setError(result.error);
    });
  }

  return (
    <div role="alertdialog" aria-labelledby="delete-deck-title" className={`${panel} flex flex-col gap-4 p-5 sm:p-6`}>
      <p id="delete-deck-title" className="font-bold">
        Delete &ldquo;{deckName}&rdquo; and its {cardCount(cards)}? This can&apos;t be undone.
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={confirmDelete} disabled={pending} className={buttonSoft}>
          {pending ? "Deleting…" : "Delete"}
        </button>
        <button
          type="button"
          onClick={() => setConfirming(false)}
          disabled={pending}
          autoFocus
          className="inline-flex min-h-12 items-center rounded-xl px-6 font-bold text-ink hover:bg-accent-tint"
        >
          Cancel
        </button>
      </div>
      {error && (
        <p role="alert" className={errorText}>
          {error}
        </p>
      )}
    </div>
  );
}
