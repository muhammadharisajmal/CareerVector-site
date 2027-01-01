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
- NEXT_PUBLIC_CONTACT_EMAIL should be an inbox you own and are willing to publish. The contact page opens the visitor’s email app. The public feedback form opens an issue draft for review on GitHub. It never submits automatically.

Use the Next.js preset with the extracted project as the root. Google services are off until configured. Verify the published URL and contact address before sharing. The ZIP omits generated dependencies, local caches and the previous Git history. Keep your existing repository history when copying changes.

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

## CareerVector V9 launch

Production settings belong in Vercel project settings. Redeploy after each change. All NEXT_PUBLIC_ values are visible to visitors. Never put passwords, OAuth tokens or private keys in them.

1. Verify that your hosting plan permits commercial use before enabling advertising. Choose a permanent hostname. If changing it, set NEXT_PUBLIC_SITE_URL to its HTTPS origin and redirect the old hostname.
2. In Google Search Console add a URL-prefix property for that origin. Set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to the HTML tag content alone if using this method. Redeploy, verify and submit /sitemap.xml.
3. In AdSense add the site. Set NEXT_PUBLIC_ADSENSE_CLIENT to the actual ca-pub- identifier with 16 digits. The account meta tag and /ads.txt are generated at build time. Check the record against the exact seller entry in your account. Do not enable ads for verification. Request review manually in AdSense.
4. Optional analytics uses NEXT_PUBLIC_GA_ID for a GA4 measurement ID. Test decline, acceptance and withdrawal in the footer. Keep GA off if using a different consent system to manage analytics until both choices are synchronized.
5. After approval, configure a Google-certified consent management provider for the site. NEXT_PUBLIC_CMP_SCRIPT_URL supports a provider-issued single HTTPS script that publishes the TCF API before hydration and supplies its own consent withdrawal controls. If the vendor requires an inline stub, extra attributes or a special placement, implement those vendor instructions before activating ads. Verify regional behavior, restrictions and privacy controls with your provider. The analytics switch does not collect advertising consent.
6. Keep Auto ads disabled. Set NEXT_PUBLIC_GUIDE_AD_SLOT to your 10-digit responsive display ad unit and NEXT_PUBLIC_ADS_ENABLED to true only after consent and placement testing. Use NEXT_PUBLIC_ARTICLE_AD_SLOT for articles. Each configured category can request one responsive unit near the end of a lesson when the placement approaches the viewport. Leave either unit unset to disable that category. Without the configured CMP and consent signal the placement stays hidden. Remove the flag and redeploy to turn off ads.
7. Provide a monitored private contact address, verify third-party disclosures and check editorial accuracy before requesting review. Revisit the host and privacy settings when adding vendors. Run node scripts/check-links.mjs after the production build.


## V12 publishing checks

- After editing guides or articles run `node scripts/index-articles.mjs` to rebuild both search indexes. Then run `npm run build`, `node scripts/check-links.mjs` and `node scripts/check-editorial.mjs`.
- RESOURCE_REFERRALS is optional server-side JSON mapping a resource slug to the approved HTTPS destination including its partner query parameters. Only use links issued for your account that keep the original provider, path and destination. No accounts or codes are included. The primary button on the resource detail page receives a disclosure and sponsored link attribute only for a configured match. Check each destination and program terms manually before deployment.
- Use Search Console to check indexing of /guides, /articles and individual pages. Compare clicks by query and country over equal periods. Use the two separate ad unit reports for revenue by lesson category once approved. Avoid recording search text or draft answers.
