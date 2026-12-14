# StudySprint

A small flashcard app: create a deck, add cards (question on the front, answer on the back) and study them with Leitner boxes. A card you get right moves up a box and comes back less often; a card you miss goes back to box 1.

**Live:** https://studysprint-dg64.vercel.app

## Where things are

| What | Where |
| --- | --- |
| PRD | [`.scratch/studysprint/spec.md`](.scratch/studysprint/spec.md) |
| Tickets | [`.scratch/studysprint/issues/`](.scratch/studysprint/issues/) |
| Project rules | [`CLAUDE.md`](CLAUDE.md) |
| Agent skills | [`.agents/skills/`](.agents/skills/) (pinned in [`skills-lock.json`](skills-lock.json)) |
| Database schema | [`supabase/schema.sql`](supabase/schema.sql) |
| Logic and tests | [`src/lib/leitner.ts`](src/lib/leitner.ts), [`src/lib/validation.ts`](src/lib/validation.ts) and their `.test.ts` files |

Tickets 01-05 are the original build. Tickets 06-08 implement three grilling decisions that were revisited after building (see "Decisions Revisited After Building" in the PRD); 08 is the "delete a deck" stretch goal.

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
| `npm test` | Run the Vitest tests |
| `npm run lint` | Lint the code |
| `npm run build` | Production build |

All database access happens in server code with the secret key; row level security is on with no policies, so the browser cannot reach the tables directly.
