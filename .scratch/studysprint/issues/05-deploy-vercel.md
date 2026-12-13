# 05: Deploy to Vercel

**What to build:** The app is live on a public Vercel URL, importing the GitHub repository (Next.js preset, default build settings). Production secrets live in Vercel's environment variables, not in the repo. A student can open the live site and create a deck that is saved in Supabase. After this, every push to the main branch redeploys automatically, and pushed branches get their own preview URL.

**Blocked by:** 01: App skeleton + create and list decks. (Deploy early so every later change redeploys itself.)

**Status:** ready-for-agent

- [ ] The Vercel project is imported from the GitHub repository with the Next.js preset
- [ ] `SUPABASE_URL` and `SUPABASE_SECRET_KEY` are set in Vercel before the deploy, with the same names as in the local env file
- [ ] The live URL opens, and creating a deck there saves it (it is still listed after reload)
- [ ] `npm run build` passes locally before deploying
- [ ] No secret appears in the repository, the build logs or the browser
- [ ] A later push to the main branch triggers a new deployment
