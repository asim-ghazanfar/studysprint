import { isUuid } from "./decks";
import { getSupabase } from "./supabase-server";

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });
  if (error) throw new Error("Could not load cards");
  return data ?? [];
}

export async function insertCard(
  deckId: string,
  front: string,
  back: string,
): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back });
  if (error) throw new Error("Could not save card");
}

export async function getCard(id: string): Promise<Card | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, deck_id, front, back, box, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error("Could not load card");
  return data;
}

export async function updateCardBox(id: string, box: number): Promise<void> {
  const { error } = await getSupabase().from("cards").update({ box }).eq("id", id);
  if (error) throw new Error("Could not save answer");
}
