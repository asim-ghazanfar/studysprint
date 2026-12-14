import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name with 'Deck name is required'", () => {
    expect(validateDeckName("")).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it("rejects a name of 81 characters with the length message", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer",
    });
  });

  it("rejects a name that is only spaces", () => {
    expect(validateDeckName("   ")).toEqual({
      ok: false,
      error: "Deck name is required",
    });
  });

  it("accepts a name of exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
  });

  it("trims surrounding spaces from a valid name", () => {
    expect(validateDeckName("  Spanish  ")).toEqual({
      ok: true,
      name: "Spanish",
    });
  });

  it("rejects a name that matches an existing deck, ignoring case", () => {
    expect(validateDeckName("spanish", ["French", "Spanish"])).toEqual({
      ok: false,
      error: 'You already have a deck called "Spanish"',
    });
  });

  it("rejects a duplicate even with surrounding spaces on either side", () => {
    expect(validateDeckName("  Spanish ", [" Spanish"])).toEqual({
      ok: false,
      error: 'You already have a deck called "Spanish"',
    });
  });

  it("accepts a name that only resembles an existing deck", () => {
    expect(validateDeckName("Spanish 2", ["Spanish"])).toEqual({
      ok: true,
      name: "Spanish 2",
    });
  });
});

describe("validateCard", () => {
  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard("", "hola")).toEqual({
      ok: false,
      errors: { front: "Front is required" },
    });
  });

  it("rejects a back that is only spaces with 'Back is required'", () => {
    expect(validateCard("hello", "   ")).toEqual({
      ok: false,
      errors: { back: "Back is required" },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard("hello", "b".repeat(201))).toEqual({
      ok: false,
      errors: { back: "Back must be 200 characters or fewer" },
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard("f".repeat(201), "hola")).toEqual({
      ok: false,
      errors: { front: "Front must be 200 characters or fewer" },
    });
  });

  it("accepts 200 characters on each side and trims spaces", () => {
    const front = "f".repeat(200);
    const back = "b".repeat(200);
    expect(validateCard(`  ${front} `, ` ${back}  `)).toEqual({
      ok: true,
      front,
      back,
    });
  });

  it("reports both errors when front and back are both invalid", () => {
    expect(validateCard("", "b".repeat(201))).toEqual({
      ok: false,
      errors: {
        front: "Front is required",
        back: "Back must be 200 characters or fewer",
      },
    });
  });
});
