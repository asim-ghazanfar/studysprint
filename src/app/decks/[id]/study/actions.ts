"use server";

import { revalidatePath } from "next/cache";
import { getCard, updateCardBox } from "@/lib/cards";
import { nextBox, type Answer } from "@/lib/leitner";

export type AnswerResult = { ok: true; box: number } | { ok: false; error: string };

export async function answerCard(cardId: string, answer: Answer): Promise<AnswerResult> {
  if (typeof cardId !== "string" || (answer !== "right" && answer !== "wrong")) {
    return { ok: false, error: "Invalid answer" };
  }
  try {
    // Read the current box from the database; never trust a box sent by the browser.
    const card = await getCard(cardId);
    if (!card) return { ok: false, error: "This card no longer exists." };
    const box = nextBox(card.box, answer);
    await updateCardBox(card.id, box);
    revalidatePath(`/decks/${card.deck_id}`);
    return { ok: true, box };
  } catch {
    return { ok: false, error: "Could not save your answer. Please try again." };
  }
}
