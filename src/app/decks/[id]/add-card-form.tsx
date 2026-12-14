"use client";

import { useActionState } from "react";
import { buttonPrimary, errorText, input, panel } from "../../ui";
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
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="font-bold">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={3}
        defaultValue={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`${input} resize-y font-card`}
      />
      {error && (
        <p id={errorId} role="alert" className={errorText}>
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
    <form
      action={formAction}
      className={`${panel} flex flex-col gap-4 p-5 sm:p-6`}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="front" label="Front (question)" value={state.front} error={state.errors.front} />
        <Field name="back" label="Back (answer)" value={state.back} error={state.errors.back} />
      </div>
      {state.errors.form && (
        <p role="alert" className={errorText}>
          {state.errors.form}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${buttonPrimary} self-start`}>
        Add card
      </button>
    </form>
  );
}
