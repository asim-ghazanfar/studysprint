Status: ready-for-agent

# StudySprint PRD

## Problem Statement

Students who want to memorise facts (vocabulary, formulas, definitions) need a quick way to keep a set of question/answer cards and drill the ones they know least. Paper cards and generic note apps don't track which cards are hard, so students re-study what they already know. StudySprint is a tiny public flashcard web app for these students: no account, no setup, just decks and cards.

## Solution

A student creates a deck, adds cards (front = question, back = answer) and studies the deck. Study mode uses Leitner boxes: each card lives in box 1-5. A correct answer moves the card up one box, a wrong answer sends it back to box 1, and cards in lower boxes are shown first. Everything is saved in Supabase Postgres so progress survives reloads.

## User Stories

1. As a student, I want to create a deck with a name, so that I can group cards by topic
2. As a student, I want to see a list of all decks on the home page, so that I can pick what to study
3. As a student, I want a clear error when I submit an empty deck name, so that I know what to fix
4. As a student, I want a clear error when a deck name is longer than 80 characters, so that I know the limit
5. As a student, I want to open a deck and see its cards, so that I can check what I have added
6. As a student, I want to add a card with a front and a back, so that I can build my deck
7. As a student, I want to see "Front is required" when I leave the front empty, so that I know what is missing
8. As a student, I want to see "Back is required" when I leave the back empty, so that I know what is missing
9. As a student, I want to be told when the front or back is over 200 characters, so that I can shorten it
10. As a student, I want the form to keep what I typed when there is an error, so that I don't retype it
11. As a student, I want each card in the deck page to show its current box, so that I can see my progress
12. As a student, I want new cards to start in box 1, so that I review them soon
13. As a student, I want to start a study session for a deck, so that I can practise
14. As a student, I want the lowest-box cards shown first, so that I spend time on what I know least
15. As a student, I want to see the front of a card first and flip it to see the back, so that I test myself before looking
16. As a student, I want "Got it" and "Missed it" buttons after flipping, so that I can record my result
17. As a student, I want a correct answer to move the card up one box (max 5), so that I see it less often
18. As a student, I want a wrong answer to send the card back to box 1, so that I see it again soon
19. As a student, I want a missed card to come back once at the end of the same session, so that I get a second try while the answer is fresh
20. As a student, I want to see "n of N" while studying, so that I know how far I am
21. As a student, I want a "Done" screen at the end of a session, so that I know I finished
22. As a student, I want to see "Add some cards first" with a link when I study an empty deck, so that I am not shown an error
23. As a student, I want my box progress saved after every answer, so that closing the tab loses nothing
24. As a student, I want the app to work on my phone, so that I can study anywhere
25. As a student, I want no login, so that I can start in seconds
26. As a student, I want to be stopped from creating a second deck with the same name, so that I never add cards to or study the wrong deck
27. As a student, I want to delete a deck I no longer need, after confirming, so that a mistyped or finished deck doesn't clutter my list

## Acceptance Criteria

1. Creating a deck named "Spanish" shows "Spanish" in the deck list after the page reloads.
2. Submitting a deck name that is empty or only spaces shows "Deck name is required" and creates nothing.
3. Submitting a deck name of 81 characters shows "Deck name must be 80 characters or fewer" and creates nothing.
4. Saving a card with an empty (or spaces-only) front shows "Front is required" and saves nothing.
5. Saving a card with an empty (or spaces-only) back shows "Back is required" and saves nothing.
6. Saving a card with a 201-character front shows "Front must be 200 characters or fewer"; a 200-character front is accepted.
7. Saving a card with a 201-character back shows "Back must be 200 characters or fewer"; a 200-character back is accepted.
8. After a validation error the form still contains the text the student typed.
9. A newly saved card appears in the deck page in box 1.
10. A card in box 2 answered "Got it" is in box 3 after the answer.
11. A card in box 5 answered "Got it" stays in box 5.
12. A card in box 4 answered "Missed it" is in box 1 after the answer.
13. Given cards in boxes 3, 1 and 2, the first card shown is the box-1 card, then box 2, then box 3.
14. Given two cards in the same box, the older one (earlier creation time) is shown first.
15. A card answered "Missed it" for the first time is shown once more after all other cards of the session, marked "Second try". Its box is 1 from the first answer; the second-try answer does not change the box and the card is not repeated again.
16. Studying a deck with no cards shows "Add some cards first" and a link to the deck page.
17. The box of a card is still the same after reloading the page.
18. The browser never calls Supabase directly; the secret key is only used in server code.
19. With a deck named "Spanish" already in the list, creating "spanish" or "  Spanish " shows `You already have a deck called "Spanish"` and creates nothing.
20. On a deck page, "Delete deck" first asks for confirmation (naming the deck and its card count); "Cancel" keeps the deck, "Delete" removes the deck and its cards and returns to the deck list, where it no longer appears.

## Implementation Decisions

- Two pure modules hold all logic and are the only test seams: a Leitner module and a card validator. Neither knows about the database or UI.
- Leitner module: one function picks the study order from a list of cards (box ascending, then creation time ascending); one function returns the new box for a card and an answer (right or wrong); one function returns the session queue after an answer (a first-time miss is appended once as a second try).
- Card validator: takes front and back, trims both, returns either the cleaned values or a list of field errors with the exact messages above. A deck-name validator follows the same shape (required, max 80, not a duplicate of an existing deck name, ignoring case and surrounding spaces).
- All reads and writes go through server code (server actions or route handlers) using the Supabase secret key from environment variables. RLS is enabled on both tables with no policies, so the browser has no access.
- Validation always runs on the server. Client-side hints are optional and never replace it.
- Three screens: home (deck list and create-deck form), deck page (cards with box, add-card form, delete deck), study page.
- A study session loads the deck's cards once and orders them with the Leitner module. Each first answer is saved to the database immediately. A first-time miss is shown once more at the end of the session; that second-try answer is not saved. The session ends when the queue is empty.
- No dates or due-time logic: boxes only decide order, so every session includes every card of the deck.
- Decks are global (no users). Deck names are unique, ignoring case and surrounding spaces; a database unique index backs up the server check.
- Deleting a deck needs an explicit confirmation step and removes its cards too (cascade).

## Decisions Revisited After Building

During grilling all eight recommendations were accepted. After building and using the first version, the user revisited three of them:

| Grilling question | Original recommendation (accepted) | Revised decision | Rationale |
| --- | --- | --- | --- |
| Q4 Deck edge cases | Duplicate deck names are allowed | Reject duplicate names (ignoring case and spaces) | Two decks with the same name look identical in the list, so cards get added to or studied from the wrong deck |
| Q6 Study flow and missed cards | A missed card is not shown again in the same session | Show a first-time miss once more at the end of the session | A second try while the answer is still fresh helps it stick; the box still drops to 1 |
| Q8 Screens and what is cut | Deleting a deck is cut from the MVP | Allow deleting a deck with a confirmation step | A mistyped or finished deck would otherwise stay in the list forever (also an assignment stretch goal) |

## Data Model

**decks**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | primary key, default generated |
| name | text | required, 1-80 characters; unique ignoring case and surrounding spaces |
| created_at | timestamptz | default now |

**cards**

| Column | Type | Rules |
| --- | --- | --- |
| id | uuid | primary key, default generated |
| deck_id | uuid | required, references decks(id), cascade on delete |
| front | text | required, 1-200 characters |
| back | text | required, 1-200 characters |
| box | integer | required, default 1, between 1 and 5 |
| created_at | timestamptz | default now |

Row level security is enabled on both tables with no policies. Only the server (secret key) can read or write.

## Leitner Rules

1. There are exactly five boxes, numbered 1 to 5.
2. Every new card starts in box 1.
3. Answered right ("Got it"): new box = old box + 1, but never above 5 (box 5 stays 5).
4. Answered wrong ("Missed it"): new box = 1, whatever the old box was.
5. Cards are shown in ascending box order (all box 1 first, then box 2, ... box 5). Cards in the same box are shown oldest first (by creation time).
6. Every card of the deck is shown once per session, in that order.
7. A card answered wrong for the first time in a session is shown once more at the end of that session ("Second try"). Its box is already 1; the second-try answer does not change the box, and the card is not repeated again.
8. A session ends when no cards remain in the queue.

## Testing Decisions

- A good test checks external behaviour through the two seams (inputs in, outputs out), not how the functions are written.
- Tested modules: the Leitner module and the card validator (plus deck-name validator). No database or UI tests; those are checked by hand.
- Required cases (at least 6): right answer box 2 -> 3; right answer box 5 stays 5; wrong answer box 4 -> 1; study order for boxes 3, 1, 2 starts with box 1; same-box tie goes to the older card; empty front rejected with "Front is required"; 201-character back rejected; 200-character values accepted; duplicate deck name rejected ignoring case and spaces; a first-time miss is queued once as a second try and never twice.
- Tests are written first (red), then the code (green). Tests are never deleted or weakened to pass.
- Prior art: none yet (new repo). Use Vitest.

## Out of Scope

- Login, accounts or sharing between users
- Editing decks or cards; deleting single cards
- Images, rich text, import/export
- Statistics pages, charts, streaks, reminders
- Time-based scheduling (due dates, daily review)
- Shuffling, search, tags or deck folders
- Any AI feature or paid service besides Supabase

## Further Notes

- Stack: Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest, deployed on Vercel. npm only.
- Environment variables: `SUPABASE_URL` and `SUPABASE_SECRET_KEY`, never committed; the secret key is server-only.
- Supabase free projects pause after inactivity; restore from the dashboard if the app stops working.
