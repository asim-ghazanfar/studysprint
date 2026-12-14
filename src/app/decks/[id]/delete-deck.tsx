"use client";

import { useRef, useState, useTransition } from "react";
import { buttonGhost, buttonSoft, cardCount, errorText, panel } from "../../ui";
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
  const returnFocus = useRef(false);

  function close() {
    setConfirming(false);
    setError(null);
    returnFocus.current = true;
  }

  if (!confirming) {
    return (
      <button
        type="button"
        ref={(el) => {
          // After Cancel, put keyboard focus back on the button that opened the dialog.
          if (el && returnFocus.current) {
            returnFocus.current = false;
            el.focus();
          }
        }}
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
    <div
      role="alertdialog"
      aria-labelledby="delete-deck-title"
      onKeyDown={(e) => {
        if (e.key === "Escape" && !pending) close();
      }}
      className={`${panel} flex flex-col gap-4 p-5 sm:p-6`}
    >
      <p id="delete-deck-title" className="font-bold">
        Delete &ldquo;{deckName}&rdquo; and its {cardCount(cards)}? This can&apos;t be undone.
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={confirmDelete} disabled={pending} className={buttonSoft}>
          {pending ? "Deleting…" : "Delete"}
        </button>
        <button type="button" onClick={close} disabled={pending} autoFocus className={buttonGhost}>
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
