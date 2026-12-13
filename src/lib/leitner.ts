export type Answer = "right" | "wrong";

export const MAX_BOX = 5;

export function nextBox(box: number, answer: Answer): number {
  if (answer === "wrong") return 1;
  return Math.min(box + 1, MAX_BOX);
}

export type StudyCard = { box: number; created_at: string };

export function studyOrder<T extends StudyCard>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box || Date.parse(a.created_at) - Date.parse(b.created_at),
  );
}
