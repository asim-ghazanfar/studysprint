"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { insertCard } from "@/lib/cards";
import { deleteDeckById, getDeck } from "@/lib/decks";
import { validateCard, type CardErrors } from "@/lib/validation";

export type AddCardState = {
  errors: CardErrors & { form?: string };
  front: string;
  back: string;
};

export async function addCard(
  deckId: string,
  _prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const front = String(formData.get("front") ?? "");
  const back = String(formData.get("back") ?? "");
  const result = validateCard(front, back);
  if (!result.ok) return { errors: result.errors, front, back };

  try {
    if (!(await getDeck(deckId))) {
      return { errors: { form: "This deck no longer exists." }, front, back };
    }
    await insertCard(deckId, result.front, result.back);
  } catch {
    return { errors: { form: "Could not save card. Please try again." }, front, back };
  }
  revalidatePath(`/decks/${deckId}`);
  return { errors: {}, front: "", back: "" };
}

export async function deleteDeck(deckId: string): Promise<{ error: string }> {
  try {
    if (typeof deckId !== "string" || !(await deleteDeckById(deckId))) {
      return { error: "This deck no longer exists." };
    }
  } catch {
    return { error: "Could not delete deck. Please try again." };
  }
  revalidatePath("/");
  // redirect() throws, so it stays outside the try block.
  redirect("/");
}
