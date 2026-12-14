# 07: Missed cards come back once in the same session

**What to build:** In a study session, a card answered "Missed it" for the first time drops to box 1 (saved immediately, as today) and is shown once more at the end of the session with a "Second try" label. The second-try answer does not change the box and the card is not repeated again. "Card n of N" counts the second tries, and the session ends when the queue is empty.

**Blocked by:** 03: Study mode with Leitner boxes.

**Status:** ready-for-agent

- [ ] Queue tests are written first through the Leitner module and fail (red), then pass (green)
- [ ] A right answer removes the card from the queue
- [ ] A first-time wrong answer moves the card to the end of the queue, marked as a second try
- [ ] A wrong answer on a second try does not add the card again
- [ ] Only first answers are saved; second-try answers never change the box
- [ ] The card shows a "Second try" label and "Card n of N" includes second tries
- [ ] The six required Leitner and validation tests still pass untouched; lint and build pass
