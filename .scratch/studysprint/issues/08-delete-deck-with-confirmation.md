# 08: Delete a deck with confirmation

**What to build:** On a deck page, a "Delete deck" button opens an inline confirmation that names the deck and its card count ("Delete "Spanish" and its 3 cards? This can't be undone."). "Cancel" closes it and keeps the deck. "Delete" removes the deck and its cards on the server and returns the student to the deck list, where the deck no longer appears. (Assignment stretch goal.)

**Blocked by:** 02: Add cards to a deck, with validation.

**Status:** ready-for-agent

- [ ] "Delete deck" never deletes without the confirmation step
- [ ] "Cancel" keeps the deck and its cards
- [ ] "Delete" removes the deck and all its cards (cascade) and returns to the deck list
- [ ] The server action validates the deck id and only runs on the server with the secret key
- [ ] A failed delete shows an error instead of crashing
- [ ] Existing tests still pass untouched; `npm test`, `npm run lint` and `npm run build` pass
