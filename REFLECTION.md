# Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
During the grilling I accepted all eight recommendations, which I shouldn't have done. After using the first build I disagreed with three. The clearest was Q6, "a missed card is not shown again in the same session": in practice a missed card needs a second try while the answer is still fresh, so missed cards now come back once at the end of the session. The other two were Q4, allowing duplicate deck names, and Q8, cutting deck deletion. All three changes are recorded in the PRD under "Decisions Revisited After Building".

**2. What did you cut from scope, and why?**
I cut login and accounts, editing decks and cards, images and import/export, statistics and streaks, and time-based (due-date) scheduling. Each of those would have taken a large part of a 2-hour build without improving the core create → add → study loop. Without due dates, the boxes only decide the order cards appear in.

**3. Name one bug or mistake that a test or git diff caught (or would have caught).**
Testing study mode in the browser showed that after each answer the page re-sorted the cards, so one card was shown twice and another was skipped. The fix keeps the session's card order fixed in the browser. The code review on that branch then caught that "Study again" didn't restart the session. Both fixes are in `75c497b`.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md holds the always-on project rules: the stack, the secrets policy, server-side validation, a 200-line file limit, and one ticket at a time. A skill like tdd is a recipe used for one kind of job, here the red → green loop that tests only at the agreed seams.

**5. Why must .env.local never be committed, and where do the keys live in production?**
`.env.local` holds the Supabase secret key, which gets past row level security. In a public repo anyone could read or delete all the data, and the Git section would score zero. In production the keys live only in Vercel's environment variables, and the app reads them in server code.
