import { describe, expect, it } from "vitest";
import { afterAnswer, boxCounts, nextBox, studyOrder } from "./leitner";

describe("nextBox", () => {
  it("moves a card in box 2 answered correctly to box 3", () => {
    expect(nextBox(2, "right")).toBe(3);
  });

  it("keeps a card in box 5 answered correctly in box 5", () => {
    expect(nextBox(5, "right")).toBe(5);
  });

  it("sends a card in box 4 answered wrong back to box 1", () => {
    expect(nextBox(4, "wrong")).toBe(1);
  });
});

describe("studyOrder", () => {
  const card = (id: string, box: number, created_at: string) => ({ id, box, created_at });

  it("shows the box-1 card first, given cards in boxes 3, 1 and 2", () => {
    const cards = [
      card("c3", 3, "2026-01-01T00:00:00Z"),
      card("c1", 1, "2026-01-02T00:00:00Z"),
      card("c2", 2, "2026-01-03T00:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["c1", "c2", "c3"]);
  });

  it("shows the older card first when two cards share a box", () => {
    const cards = [
      card("newer", 2, "2026-01-05T00:00:00Z"),
      card("older", 2, "2026-01-01T00:00:00Z"),
    ];
    expect(studyOrder(cards).map((c) => c.id)).toEqual(["older", "newer"]);
  });
});

describe("afterAnswer", () => {
  const item = (id: string, secondTry = false) => ({ id, secondTry });

  it("removes a card answered right from the session queue", () => {
    expect(afterAnswer([item("a"), item("b")], "right")).toEqual([item("b")]);
  });

  it("moves a first-time miss to the end of the queue as a second try", () => {
    expect(afterAnswer([item("a"), item("b")], "wrong")).toEqual([
      item("b"),
      item("a", true),
    ]);
  });

  it("does not queue a card again when its second try is missed", () => {
    expect(afterAnswer([item("a", true), item("b")], "wrong")).toEqual([item("b")]);
  });
});

describe("boxCounts", () => {
  it("counts zero cards in every box for an empty deck", () => {
    expect(boxCounts([])).toEqual([0, 0, 0, 0, 0]);
  });

  it("counts cards per box, given cards in boxes 1, 3, 3 and 5", () => {
    const cards = [{ box: 1 }, { box: 3 }, { box: 3 }, { box: 5 }];
    expect(boxCounts(cards)).toEqual([1, 0, 2, 0, 1]);
  });
});
