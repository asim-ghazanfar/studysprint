# 06: Reject duplicate deck names

**What to build:** When a student creates a deck whose name matches an existing deck (ignoring case and surrounding spaces), the server rejects it with `You already have a deck called "<existing name>"`, nothing is created, and the form keeps what they typed. A database unique index on the normalised name backs up the server check so two simultaneous requests can't both succeed.

**Blocked by:** 01: App skeleton + create and list decks.

**Status:** ready-for-agent

- [ ] Duplicate-name tests are written first through the deck-name validator and fail (red), then pass (green)
- [ ] With "Spanish" existing, "spanish" and "  Spanish " are rejected with `You already have a deck called "Spanish"`
- [ ] A name that differs only from other decks (e.g. "Spanish 2") is accepted
- [ ] The check runs on the server; nothing is created on error and the typed text stays in the form
- [ ] A unique index on lower(trim(name)) exists in the database and in `supabase/schema.sql`
- [ ] Existing tests still pass untouched; `npm test`, `npm run lint` and `npm run build` pass
