export type DeckNameResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

export function validateDeckName(input: string): DeckNameResult {
  const name = input.trim();
  if (name.length === 0) return { ok: false, error: "Deck name is required" };
  if (name.length > 80) {
    return { ok: false, error: "Deck name must be 80 characters or fewer" };
  }
  return { ok: true, name };
}
