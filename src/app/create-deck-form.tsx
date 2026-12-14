"use client";

import { useActionState } from "react";
import { createDeck, type CreateDeckState } from "./actions";
import { buttonPrimary, errorText, input, panel } from "./ui";

const initialState: CreateDeckState = { error: null, name: "" };

export function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeck, initialState);

  return (
    <form action={formAction} className={`${panel} flex flex-col gap-3 p-5 sm:p-6`}>
      <label htmlFor="deck-name" className="font-bold">
        New deck
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="deck-name"
          name="name"
          placeholder="For example: Spanish verbs"
          defaultValue={state.name}
          aria-invalid={state.error ? true : undefined}
          aria-describedby={state.error ? "deck-name-error" : undefined}
          className={input}
        />
        <button type="submit" disabled={pending} className={`${buttonPrimary} shrink-0`}>
          Create deck
        </button>
      </div>
      {state.error && (
        <p id="deck-name-error" role="alert" className={errorText}>
          {state.error}
        </p>
      )}
    </form>
  );
}
