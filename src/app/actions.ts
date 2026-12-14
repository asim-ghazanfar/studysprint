"use server";

import { revalidatePath } from "next/cache";
import { DuplicateDeckNameError, insertDeck, listDeckNames } from "@/lib/decks";
import { duplicateDeckNameMessage, validateDeckName } from "@/lib/validation";

export type CreateDeckState = { error: string | null; name: string };

const saveFailed = "Could not create deck. Please try again.";

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = String(formData.get("name") ?? "");
  const basic = validateDeckName(raw);
  if (!basic.ok) return { error: basic.error, name: raw };

  try {
    const result = validateDeckName(raw, await listDeckNames());
    if (!result.ok) return { error: result.error, name: raw };
    await insertDeck(result.name);
  } catch (e) {
    if (e instanceof DuplicateDeckNameError) {
      // The database index caught a duplicate our list check missed (e.g. a race).
      const again = validateDeckName(raw, await listDeckNames().catch(() => []));
      return { error: again.ok ? duplicateDeckNameMessage(basic.name) : again.error, name: raw };
    }
    return { error: saveFailed, name: raw };
  }
  revalidatePath("/");
  return { error: null, name: "" };
}
