"use server";

import { revalidatePath } from "next/cache";
import { DuplicateDeckNameError, insertDeck, listDeckNames } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

export type CreateDeckState = { error: string | null; name: string };

const saveFailed = "Could not create deck. Please try again.";

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = String(formData.get("name") ?? "");
  let existing: string[];
  try {
    existing = await listDeckNames();
  } catch {
    return { error: saveFailed, name: raw };
  }
  const result = validateDeckName(raw, existing);
  if (!result.ok) return { error: result.error, name: raw };

  try {
    await insertDeck(result.name);
  } catch (e) {
    if (e instanceof DuplicateDeckNameError) {
      // Another request created the same name between our check and the insert.
      return { error: `You already have a deck called "${result.name}"`, name: raw };
    }
    return { error: saveFailed, name: raw };
  }
  revalidatePath("/");
  return { error: null, name: "" };
}
