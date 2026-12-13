import { connection } from "next/server";
import { listDecks } from "@/lib/decks";

export async function DeckList() {
  await connection();
  const decks = await listDecks();

  if (decks.length === 0) {
    return <p className="text-zinc-600">No decks yet. Create your first one.</p>;
  }

  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id} className="rounded border border-zinc-200 px-3 py-2">
          {deck.name}
        </li>
      ))}
    </ul>
  );
}
