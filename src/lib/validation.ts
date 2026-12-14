export type DeckNameResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

export function validateDeckName(
  input: string,
  existingNames: string[] = [],
): DeckNameResult {
  const name = input.trim();
  if (name.length === 0) return { ok: false, error: "Deck name is required" };
  if (name.length > 80) {
    return { ok: false, error: "Deck name must be 80 characters or fewer" };
  }
  const key = name.toLowerCase();
  const existing = existingNames.find((n) => n.trim().toLowerCase() === key);
  if (existing !== undefined) {
    return { ok: false, error: duplicateDeckNameMessage(existing.trim()) };
  }
  return { ok: true, name };
}

export function duplicateDeckNameMessage(existingName: string): string {
  return `You already have a deck called "${existingName}"`;
}

export type CardErrors = { front?: string; back?: string };
export type CardResult =
  | { ok: true; front: string; back: string }
  | { ok: false; errors: CardErrors };

export function validateCard(frontInput: string, backInput: string): CardResult {
  const front = frontInput.trim();
  const back = backInput.trim();
  const errors: CardErrors = {};
  if (front.length === 0) errors.front = "Front is required";
  else if (front.length > 200) errors.front = "Front must be 200 characters or fewer";
  if (back.length === 0) errors.back = "Back is required";
  else if (back.length > 200) errors.back = "Back must be 200 characters or fewer";
  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, front, back };
}
