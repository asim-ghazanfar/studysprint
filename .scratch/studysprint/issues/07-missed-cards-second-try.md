# 07: Missed cards come back once in the same session

**What to build:** In a study session, a card answered "Missed it" for the first time drops to box 1 (saved immediately, as today) and is shown once more at the end of the session with a "Second try" label. The second-try answer does not change the box and the card is not repeated again. "Card n of N" counts the second tries, and the session ends when the queue is empty.

**Blocked by:** 03: Study mode with Leitner boxes.

**Status:** done

- [x] Queue tests are written first through the Leitner module and fail (red), then pass (green)
- [x] A right answer removes the card from the queue
- [x] A first-time wrong answer moves the card to the end of the queue, marked as a second try
- [x] A wrong answer on a second try does not add the card again
- [x] Only first answers are saved; second-try answers never change the box
- [x] The card shows a "Second try" label and "Card n of N" includes second tries
- [x] The six required Leitner and validation tests still pass untouched; lint and build pass
