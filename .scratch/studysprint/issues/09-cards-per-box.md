# 09: Show how many cards are in each box

**What to build:** On a deck page, the student sees five small boxes labelled Box 1 to Box 5, each showing how many of the deck's cards are in it. Boxes holding cards are tinted, darker for higher boxes, so progress through the deck is visible at a glance. Counts update after studying. (Assignment stretch goal: "Show how many cards are in each box, per deck".)

**Blocked by:** 03: Study mode with Leitner boxes.

**Status:** ready-for-agent

- [ ] Box-count tests are written first and committed failing (red), then pass (green)
- [ ] A deck with no cards shows 0 in all five boxes
- [ ] Cards in boxes 1, 3, 3 and 5 show counts 1, 0, 2, 0, 1
- [ ] The result always has exactly five entries
- [ ] Screen readers hear each box and its count (for example "Box 3: 2 cards")
- [ ] Works on a phone screen; existing tests still pass untouched; lint and build pass
