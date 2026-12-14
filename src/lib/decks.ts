import { isUuid } from "./ids";
import { getSupabase } from "./supabase-server";

export type Deck = { id: string; name: string; created_at: string };
export type DeckSummary = Deck & { card_count: number };

export async function listDecks(): Promise<DeckSummary[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at, cards(count)")
    .order("created_at", { ascending: false });
  if (error) throw new Error("Could not load decks");
  return (data ?? []).map(({ cards, ...deck }) => ({
    ...deck,
    card_count: cards[0]?.count ?? 0,
  }));
}

export class DuplicateDeckNameError extends Error {}

export async function listDeckNames(): Promise<string[]> {
  const { data, error } = await getSupabase().from("decks").select("name");
  if (error) throw new Error("Could not load decks");
  return (data ?? []).map((d) => d.name);
}

export async function insertDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  // 23505 = unique violation from the case-insensitive name index.
  if (error?.code === "23505") throw new DuplicateDeckNameError(name);
  if (error) throw new Error("Could not create deck");
}

export async function getDeck(id: string): Promise<Deck | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error("Could not load deck");
  return data;
}

// Deletes the deck and, through the foreign-key cascade, all of its cards.
export async function deleteDeckById(id: string): Promise<boolean> {
  if (!isUuid(id)) return false;
  const { data, error } = await getSupabase().from("decks").delete().eq("id", id).select("id");
  if (error) throw new Error("Could not delete deck");
  return (data ?? []).length > 0;
}
