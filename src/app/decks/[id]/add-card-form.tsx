"use client";

import { useActionState } from "react";
import { addCard, type AddCardState } from "./actions";

const initialState: AddCardState = { errors: {}, front: "", back: "" };

function Field({
  name,
  label,
  value,
  error,
}: {
  name: "front" | "back";
  label: string;
  value: string;
  error?: string;
}) {
  const errorId = `${name}-error`;
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={2}
        defaultValue={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="rounded border border-zinc-300 px-3 py-2"
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(
    addCard.bind(null, deckId),
    initialState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <Field name="front" label="Front (question)" value={state.front} error={state.errors.front} />
      <Field name="back" label="Back (answer)" value={state.back} error={state.errors.back} />
      {state.errors.form && (
        <p role="alert" className="text-sm text-red-600">
          {state.errors.form}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white disabled:opacity-50"
      >
        Add card
      </button>
    </form>
  );
}
