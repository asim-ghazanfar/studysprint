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

export type QueueItem = { secondTry: boolean };

export function afterAnswer<T extends QueueItem>(queue: T[], answer: Answer): T[] {
  const [current, ...rest] = queue;
  if (answer === "wrong" && !current.secondTry) {
    return [...rest, { ...current, secondTry: true }];
  }
  return rest;
}

// How many cards sit in each box; index 0 is box 1.
export function boxCounts(cards: { box: number }[]): number[] {
  const counts = Array<number>(MAX_BOX).fill(0);
  for (const { box } of cards) counts[box - 1] += 1;
  return counts;
}
