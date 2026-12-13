# 03: Study mode with Leitner boxes

**What to build:** From a deck, the student starts a study session. Cards come in ascending box order (oldest first within a box). The student sees the front, flips to the back, then presses "Got it" or "Missed it". A right answer moves the card up one box (never above 5); a wrong answer sends it to box 1. Each answer is saved to the database immediately. Each card is shown exactly once per session; a missed card is not repeated (it is in box 1, so it comes first next session). The page shows progress ("n of N"), a "Done" screen at the end, and "Add some cards first" with a link when the deck is empty.

**Blocked by:** 02: Add cards to a deck, with validation.

**Status:** ready-for-agent

- [ ] Leitner tests are written first and fail (red), then pass (green)
- [ ] A card in box 2 answered right moves to box 3
- [ ] A card in box 5 answered right stays in box 5
- [ ] A card in box 4 answered wrong goes to box 1
- [ ] Given cards in boxes 3, 1 and 2, the first card shown is the box-1 card, then box 2, then box 3
- [ ] Two cards in the same box are shown oldest first
- [ ] Each card is shown exactly once per session; a missed card is not repeated in the same session
- [ ] Boxes are still correct after reloading the page
- [ ] An empty deck shows "Add some cards first" with a link back to the deck
- [ ] All database writes happen in server code; the browser never calls Supabase
- [ ] `npm test` passes with at least 6 meaningful tests in total; lint and build pass
