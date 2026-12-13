# 01: App skeleton + create and list decks

**What to build:** A student opens the app, types a deck name, saves it, and sees it in the list of decks on the home page. Decks are stored in Supabase Postgres. The browser never talks to Supabase; all database access happens in server code using the secret key from environment variables. This ticket also sets up the project (Next.js App Router with TypeScript, Tailwind, Vitest, npm scripts for dev, test, lint and build) and provides the database schema for decks and cards (matching the PRD data model, with row level security on and no policies) so the tables can be created in Supabase.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] Deck-name validator tests are written first and fail (red), then pass (green)
- [ ] Empty or spaces-only deck name shows "Deck name is required" and creates nothing
- [ ] Deck name of 81 characters shows "Deck name must be 80 characters or fewer"; 80 characters is accepted
- [ ] Creating a deck named "Spanish" shows "Spanish" in the deck list after reload
- [ ] Validation runs on the server, not only in the browser
- [ ] The secret key is only read in server code and never reaches client components
- [ ] Schema for decks and cards is provided, with RLS enabled on both tables
- [ ] `npm test`, `npm run lint` and `npm run build` all pass
- [ ] No `.env` file or key is committed
