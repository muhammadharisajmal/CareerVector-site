# CareerVector

Open the extracted CareerVector folder in Cursor. Install Node.js 22 or 24 and run these commands in the terminal from the folder containing package.json.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To choose another port use `npm run dev -- -p 30001`.

## Launch settings

The project runs without API keys. For a public release set these environment variables in Vercel and rebuild. For local work use .env.local.

- NEXT_PUBLIC_SITE_URL defaults to https://career-vector-site.vercel.app. Use your actual public origin without a trailing slash when changing domains. The sitemap, canonical URLs and robots rules use it.
- NEXT_PUBLIC_CONTACT_EMAIL should be an inbox you own and are willing to publish. The contact page opens the visitor’s email app. Without an address, the page explains that email is unavailable.

Use the Next.js preset with the extracted project as the root. No analytics, ad accounts, subscriptions, external email services or database are connected. Verify the published URL and contact address before sharing. The ZIP omits generated dependencies, local caches and the previous Git history. Keep your existing repository history when copying changes.

## Features and maintenance

- The interest quiz has five questions. Field preference contributes three points, with one point per activity match. The rubric lives in src/app/quiz/Quiz.tsx. It is an exploration tool with no validated aptitude or salary prediction.
- Compare two careers and copy the resulting URL to share a selection. My plan stores bookmarks and checked milestones in local storage under cv-plan-v1. No account or cross-device sync is used.
- The directory has 30 roles across eight interest groups and 36 roadmaps. The six new starter projects are three-week practice plans. Study durations are estimates.
- Keep the domain map, quiz profiles and roadmap targets aligned when adding roles. A career may have multiple roadmaps. The first one is used in comparison and quiz results.
- The 67 short career exercises retain their original URLs. The previous full article source is preserved in archive/original-articles.txt outside the public directory. The compact search index is in src/data/articleIndex.ts. Run `node scripts/index-articles.mjs` after editing article metadata.
- Directory cards show learning details. Old compensation fields are retained in the original career records for reference and should be verified before reuse. Review the software developer pay note against the linked U.S. Bureau of Labor Statistics page when updating it.

## Production check

```sh
npm run build
node scripts/check-links.mjs
npm start
```

Check the homepage categories, complete a quiz, compare two careers, save a role, mark a roadmap step, then reload My plan. Check the mobile menu and search. The link checker examines generated internal anchors. It does not check external websites or live hosting settings.
