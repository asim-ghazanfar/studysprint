# StudySprint

[![Tests](https://github.com/asim-ghazanfar/studysprint/actions/workflows/test.yml/badge.svg)](https://github.com/asim-ghazanfar/studysprint/actions/workflows/test.yml)

A small flashcard app: create a deck, add cards (question on the front, answer on the back) and study them with Leitner boxes. A card you get right moves up a box and comes back less often; a card you miss goes back to box 1.

**Live:** https://studysprint-dg64.vercel.app

## Where things are

| What | Where |
| --- | --- |
| PRD | [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md) |
| Tickets | [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/) |
| Reflection | [`REFLECTION.md`](REFLECTION.md) |
| Project rules | [`CLAUDE.md`](CLAUDE.md) |
| Agent skills | [`.agents/skills/`](.agents/skills/) (pinned in [`skills-lock.json`](skills-lock.json)) |
| Database schema | [`supabase/schema.sql`](supabase/schema.sql) |
| Logic and tests | [`src/lib/leitner.ts`](src/lib/leitner.ts), [`src/lib/validation.ts`](src/lib/validation.ts) and their `.test.ts` files |

Tickets 01-05 are the original build. Tickets 06-08 implement three grilling decisions that were revisited after building (see "Decisions Revisited After Building" in the PRD); 08 is the "delete a deck" stretch goal. Ticket 09 is the "cards in each box" stretch goal.

## Stretch goals

| Stretch goal | Where |
| --- | --- |
| Delete a deck with an "Are you sure?" step | Ticket 08, deck page "Delete deck" |
| Show how many cards are in each box, per deck | Ticket 09, the five boxes on each deck page |
| Run the code-review skill and fix what it finds | Every ticket branch; see the log below |
| GitHub Action that runs `npm test` on every push | [`.github/workflows/test.yml`](.github/workflows/test.yml) |

## Code review log

The `code-review` skill (Standards + Spec reviewers) was run on every ticket branch before merging. Fixes it led to:

| Ticket | Review finding | Fix commit |
| --- | --- | --- |
| 01 | A failed insert crashed the page and lost the typed deck name | `854450c` |
| 02 | The add-card action trusted the deck id sent by the browser | `14dd845` |
| 03 | "Study again" did not start a new session; answer input checks | `75c497b` |
| 04 | Duplicated UI strings, hard-coded colours, unlayered custom CSS | `3879c83` |
| 06 | Duplicate message built twice; basic checks ran after the database lookup | `89091ec` |
| 07 | No findings | none |
| 08 | Escape did not close the confirmation; focus was lost after Cancel | `61c30d3` |
| 09 | Box counts not reliably read by screen readers; colours outside the theme | `ecbf182` |

Other fixes: `aad0c40` (box shown as dots, a design request) and `a4a3982` (Done screen wording, found by an independent audit).

## Stack

Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, Vitest. Deployed on Vercel.

## Run it locally

1. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in its SQL editor.
2. Create `.env.local` (never commit it) with:
   ```
   SUPABASE_URL=https://<your-project>.supabase.co
   SUPABASE_SECRET_KEY=<your secret key>
   ```
3. Install and run:
   ```
   npm install
   npm run dev
   ```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app at http://localhost:3000 |
| `npm test` | Run the Vitest tests (also run by GitHub Actions on every push) |
| `npm run lint` | Lint the code |
| `npm run build` | Production build |

All database access happens in server code with the secret key; row level security is on with no policies, so the browser cannot reach the tables directly.
