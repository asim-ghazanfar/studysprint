"use server";

import { revalidatePath } from "next/cache";
import { insertDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

export type CreateDeckState = { error: string | null; name: string };

export async function createDeck(
  _prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const raw = String(formData.get("name") ?? "");
  const result = validateDeckName(raw);
  if (!result.ok) return { error: result.error, name: raw };

  await insertDeck(result.name);
  revalidatePath("/");
  return { error: null, name: "" };
}
