"use client";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-10">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-zinc-600">We could not load your decks. Please try again.</p>
      <button
        onClick={() => retry()}
        className="self-start rounded bg-zinc-900 px-4 py-2 text-white"
      >
        Try again
      </button>
    </main>
  );
}
