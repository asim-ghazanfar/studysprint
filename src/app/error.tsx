"use client";

import { buttonPrimary, heading, page } from "./ui";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className={page}>
      <h1 className={heading}>This page didn&apos;t load</h1>
      <p className="text-muted">
        StudySprint couldn&apos;t reach its database. Check your connection and try again.
      </p>
      <button onClick={() => retry()} className={`${buttonPrimary} self-start`}>
        Try again
      </button>
    </main>
  );
}
