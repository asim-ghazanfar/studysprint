# 02: Add cards to a deck, with validation

**What to build:** A student opens a deck from the home page, sees the deck's cards (front, back and current box), and adds a new card with a front and a back. Input is trimmed and validated on the server with exact error messages. When validation fails, nothing is saved and the form keeps what the student typed. A newly saved card appears in the deck in box 1.

**Blocked by:** 01: App skeleton + create and list decks.

**Status:** done

- [x] Card validator tests are written first and fail (red), then pass (green)
- [x] Empty or spaces-only front is rejected with "Front is required"
- [x] Empty or spaces-only back is rejected with "Back is required"
- [x] A 201-character front is rejected with "Front must be 200 characters or fewer"; 200 characters is accepted
- [x] A 201-character back is rejected with "Back must be 200 characters or fewer"; 200 characters is accepted
- [x] Validation runs on the server; nothing is saved on error
- [x] After an error the form still contains what the student typed
- [x] A saved card appears on the deck page in box 1
- [x] `npm test`, `npm run lint` and `npm run build` all pass
