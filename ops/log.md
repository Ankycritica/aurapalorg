# AuraPal agent log

## 2026-10-15 — baseline (set up by Claude with Ankit)

Metrics: 32 users · 6 signups last 7d · 0 generations last 7d (last one 2026-09-19) · ~17 page views last 7d.

Shipped:
- Removed stale pricing, fake 4.8★ rating and duplicate static content from every page (d497c60)
- 4 landing pages: /ats-resume-checker, /free-cover-letter-generator, /linkedin-profile-review, /ai-interview-questions
- 3 posts: resume bullet examples, cover letters, STAR answers
- Canonicals moved to www, sitemap generated at build with lastmod, footer "Free tools" links
- Removed fabricated testimonial and decorative star rows
- marketing/2026-10-15.md

Needs Ankit: guest try-without-signup, Google Search Console, leaked password protection.

## 2026-10-21 — weekly run

Metrics (7d to Oct 21): 33 users (+1) · 1 signup (was 6) · 0 generations (unchanged; last 2026-09-19) · 0 users generating · 4 page views (was ~17).

Health: prod deployment READY on main HEAD; /, /ats-resume-checker checked live (one H1, no stale pricing, no errors); no edge-function errors in 24h. Advisors: leaked password protection still off; 6 SECURITY DEFINER RPCs executable by signed-in users (WARN). WebFetch to aurapal.org was not permitted in this run; used the Vercel fetch tool instead.

Shipped:
- SEO fix: all titles ≤ 60 / descriptions ≤ 160 (cover letter + interview landing pages, homepage prerender, index.html fallback, two long post titles via new `seoTitle`); /privacy and /terms now set their own title + canonical (acd8dc3)
- Post: /blog/resume-summary-examples (01c0338)
- Improvement: per-page OG images for all 19 public pages + honest default og-image.png (eee55d3)
- marketing/2026-10-21.md

Notes: smoke test ignores `/_vercel/insights/script.js` 404 (only exists on Vercel) and sandbox network errors to Google fonts/auth. Use playwright ≥ 1.56 with /opt/pw-browsers/chromium (1.48 fails on old headless). `pkill -f "vite preview"` kills the calling shell; use `pkill -f "[v]ite preview"`.

Needs Ankit: guest try-without-signup (biggest lever — usage flat for a month), Search Console, leaked password protection, review SECURITY DEFINER RPCs.

## 2026-10-21 (later) — guest roast, requested by Ankit

- New edge function `guest-roast` (verify_jwt off, own limits): fixed server-side roast prompt (clients cannot send prompts), resume 200–15,000 chars, 2 per IP hash per 24h, 200 per day overall, attempts logged as `guest_roast` in analytics_events, resume text never stored. Existing functions, schema and auth untouched.
- /resume-roast moved out of ProtectedRoute: visitors get one roast (localStorage flag plus server limit), then a "Sign in free to keep going" card; a second try goes to /auth?next=/resume-roast. Aura chat, Regen and Share stay signed-in only.
- CTAs: homepage hero "Roast my resume — no sign-up"; /ats-resume-checker and /ai-resume-roast point to /resume-roast.
- Sidebar logo was an H1 on every app page; now a <p>.
- Tested locally with the function stubbed (Deno) and the UI flow mocked (Playwright). The live function could not be called from the agent sandbox (network), so the first real guest roast is the live check: query `select * from analytics_events where event_name='guest_roast'` and the function logs.
- Metric to watch: guest_roast count vs signups.

## 2026-10-21 (later) — sign-in page replaced, requested by Ankit

- The full-screen /auth page is gone. Sign-in is a dialog over the current page (Google first, email behind "Use email instead"); every link to /auth opens it in place. /auth shows the homepage with the dialog open. Signed-in-only pages now pass ?next so sign-in returns people to the page they wanted.
- The GitHub push for c41b4a5 did not trigger a Vercel build; deployed it manually via the Vercel API (dpl_cUTq2iWTbnZACKUttKa5HMMrgBu8). If pushes stop deploying again, check the Vercel ↔ GitHub connection.

## 2026-10-26 — check requested by Ankit

Metrics (7d): 35 users · 2 signups (prev 7d: 4) · 0 generations (last 2026-09-19) · 0 guest roasts since launch on Oct 21 · 17 page views (prev 15). No Vercel runtime errors in 7d; no edge-function errors.

Fixed:
- /resume-roast (public since Oct 21) was not prerendered, so it served the homepage title and canonical. Added it to the prerender list with its own title, description and OG card; the page also sets them client-side via useSeo.

Checked: the 6 SECURITY DEFINER RPC warnings are safe (all check auth.uid()). guest-roast is ACTIVE but has had no traffic yet.

Schedule: full run Wednesday plus a Saturday health run (see AGENT.md "Two kinds of run").

Needs Ankit: post the marketing drafts (traffic is the bottleneck), Google Search Console, leaked password protection.

## 2026-10-26 (later) — resume upload broken, reported by Ankit

- Uploading a PDF or .docx never filled the resume box on /resume-roast and /resume-builder, but the file card still said "Text extracted". Cause: pdfjs-dist 6.3 with a 4.4.168 worker from cdnjs (version mismatch), and the bundled mammoth hitting an @xmldom DOMParser error.
- Fix (9721989): shared `src/lib/extractResumeText.ts` with a bundled pdf.js worker and mammoth's browser build; failures clear the file and show a specific message (scanned PDF, .doc, too large).
- Smoke test should now include uploading a text PDF and a .docx to /resume-roast and asserting the textarea fills.

## 2026-10-28 — weekly run

Metrics (7d to Oct 28): 36 users (+3 vs 33 on Oct 21) · 3 signups (prev full run: 1) · 0 generations (unchanged; last 2026-09-19) · 0 users generating · 23 page views (was 4 on Oct 21, 17 on Oct 26) · 0 guest_roast events (0 all-time since launch Oct 21).

Health: prod deployment READY on main HEAD (bd5bde7 before this run); /, /blog, /resume-roast, /free-cover-letter-generator fetched live via the Vercel fetch tool (WebFetch permission timed out): one H1, own title + canonical, no stale pricing, no errors. No Vercel runtime errors in 7d; no edge-function log entries in 24h. Advisors unchanged: leaked password protection off; 6 SECURITY DEFINER RPC WARNs (verified safe Oct 26). All public routes are prerendered (privacy/terms set theirs client-side). Smoke test: 23 routes one H1 and no console errors; PDF and .docx upload on /resume-roast fill the textarea.

Shipped:
- Post: /blog/tell-me-about-yourself-answer + OG card (1edec22)
- Improvement: AuthContext no longer polls check-subscription every 60s; it runs once per signed-in user per page load (754257e). Not testable signed-in from the sandbox; worth a glance at check-subscription invocation counts next week.
- marketing/2026-10-28.md (769556c), deploy dpl_2tyqTvNSx8wh2QysRjM6vWK5SewA READY.

Noticed: the /blog page sets its client-side title to "AuraPal Blog — Career Guides & Job Search Tactics" while the prerender says "…Resume and Salary Research"; harmless, aligned later. Settings.tsx still invokes check-subscription after a `?checkout=success` return (billing is gone; dead path).

Needs Ankit: guest roast has had zero uses in a week — it needs traffic, so posting the drafts (with the /resume-roast link in comments where allowed) matters more than any page change; Google Search Console; leaked password protection.

## 2026-10-31 — Saturday health run

Metrics (7d to Oct 31): 37 users (+1 vs 36 on Oct 28) · 3 signups · 0 generations (last 2026-09-19) · 0 users generating · 10 page views (23 on Oct 28) · 0 guest_roast events (0 all-time).

Health: prod READY on main HEAD (4b43f87); /, /resume-roast, /blog, /ats-resume-checker, /salary-checker-free fetched live via the Vercel fetch tool: own title + canonical, one H1, no stale pricing or error text. All prerendered routes have their own title + canonical. No Vercel runtime errors in 7d; no edge-function log entries in 24h. Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 18 routes, one H1, no page errors.

Fixed:
- Three prerendered meta descriptions were over 160 chars (/ai-resume-roast 172, /salary-checker-free 167, /features 161); trimmed (43eaaf6), deploy dpl_4fjYZi2NbGUKiqgFb3ETEGWg41CX READY.

Needs Ankit: traffic — page views halved and guest roast still unused; post the marketing drafts. Search Console; leaked password protection.

## 2026-11-11 — weekly run

Metrics (7d to Nov 11): 39 users (+3 vs 36 on Oct 28) · 2 signups (Oct 28: 3) · 0 generations (last 2026-09-19) · 0 users generating · 4 page views (Oct 28: 23, Oct 31: 10) · 0 guest_roast events (0 all-time since Oct 21).

Health: prod READY on main HEAD (4d7dfd8, Ankit's README/.gitignore commits of Nov 4 deployed fine). /, /blog, /resume-roast, /salary-checker-free fetched live via the Vercel fetch tool (WebFetch permission timed out again): one H1, own title + canonical, no stale pricing or error text. No Vercel runtime errors in 7d; no edge-function log entries in 24h. Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 24 routes, one H1, no page errors; PDF and .docx upload on /resume-roast fill the textarea (test each on a fresh page — the file input is replaced by a card after one upload).

Gap: no run was logged for Nov 4 (full) or Nov 7 (health). Either those scheduled runs did not fire or they did not get as far as logging.

Shipped:
- Post: /blog/salary-negotiation-email-template + OG card (b14d082). Blog renderer now joins consecutive "> " lines into one blockquote (bare ">" = paragraph break) so email templates render as one block.
- Improvement: "Related guides" block on every post — 2 related posts (same tool first, then newest) + the matching public landing page (e3348ef). Before, every post showed the same first two posts.
- marketing/2026-11-11.md (5cb9149), deploy dpl_GvXdckbiyrXWELkBTKjPqsETeYek READY, post live.

Needs Ankit: traffic is near zero (4 tracked page views in a week) and the guest roast is still unused after three weeks — content without distribution isn't moving anything, so posting the drafts matters most. Google Search Console (still not verified, so there is no search data at all); leaked password protection.

## 2026-11-13 — SEO fixes, requested by Ankit

- Prerendered blog posts now contain the full article HTML (was H1 + teaser only), so crawlers that skip JS (Bing, AI search) see the content.
- Real 404s: vercel.json catch-all rewrite replaced by an explicit list of SPA routes; unknown paths get dist/404.html (noindex) with status 404. Verified live: /this-page-does-not-exist → 404; /auth/callback, /dashboard, /privacy → 200. **Any new SPA route must be added to vercel.json rewrites** (or it will 404 on direct load).
- Blog posts: og:type article, article:published_time, BlogPosting image + dateModified (1339870, dpl_pJZTcahP499wQBf5yDKJkJtsJHse READY).
- Search check: "aurapal.org" returns no results for the site itself; the site is likely not indexed. Search Console verification is the blocker.

## 2026-11-18 — weekly run

Metrics (7d to Nov 18): 42 users (+3 vs 39 on Nov 11) · 3 signups (Nov 11: 2) · 0 generations (last 2026-09-19) · 0 users generating · 16 page views (Nov 11: 4) · 1 guest_roast event (first ever; 0 before).

Health: prod READY on main HEAD (56f55e7) before this run. /, /blog, /resume-roast, /free-cover-letter-generator fetched live via the Vercel fetch tool (curl blocked by the sandbox proxy): one H1, own title + canonical, no stale pricing or error text. No Vercel runtime errors in 7d; no edge-function errors in 24h. Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 26 routes, one H1, no page errors; PDF and .docx upload on /resume-roast fill the textarea.

Gap: no Saturday health run logged for Nov 14.

Shipped:
- Post: /blog/career-change-resume + OG card (94ab13c).
- Improvement: RSS feed at /rss.xml (10 posts, newest first) built by scripts/prerender.mjs, plus a `<link rel="alternate" type="application/rss+xml">` on every prerendered page (f835174). Verified live, served as application/xml.
- marketing/2026-11-18.md (4eebaf1), deploy dpl_497bpk6qKQNakeC9veYECdpCFv3r READY, post and feed live.

Noticed: ResumeBuilder.tsx prompts Gemini to "add inferred metrics where missing", which can put invented numbers on a user's resume. Added to Needs Ankit rather than changed, since it alters tool output.

Needs Ankit: post the drafts (page views are up from 4 to 16 and the guest roast finally got its first use, so distribution is starting to show); OK the resume-builder prompt fix; Google Search Console; leaked password protection.

## 2026-11-25 — weekly run

Metrics (7d to Nov 25): 45 users (+3 vs 42 on Nov 18) · 3 signups (Nov 18: 3) · 0 generations (last 2026-09-19) · 0 users generating · 6 page views (Nov 18: 16) · 0 guest_roast events (Nov 18: 1; 1 all-time).

Health: prod READY on main HEAD (6bbf299) before this run. /, /blog, /resume-roast, /ats-resume-checker fetched live via the Vercel fetch tool: one H1, own title + canonical, no stale pricing or error text. No Vercel runtime errors in 7d; no edge-function log entries in 24h. Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 26 routes, one H1, no page errors.

Saturday runs: no Saturday health run has been logged since Oct 31. Checked the scheduled tasks: only the Wednesday "AuraPal weekly improvement" task exists; there is no Saturday task, so those runs were never scheduled (not failing).

Shipped:
- Post: /blog/linkedin-about-section-examples + OG card (dc1c62b). Links to /linkedin-roaster; related landing /linkedin-profile-review.
- Improvement: BreadcrumbList JSON-LD on every prerendered page except home (Home > [Blog >] page), built in scripts/prerender.mjs (b966204). Prerender only: the client-side useSeo JSON-LD is added alongside, so adding it there too would duplicate it on direct loads.
- marketing/2026-11-25.md (05ced41), deploy dpl_EKwqafKmqw54Kxza9umsNQEhnwDz READY, post live with og:image and BreadcrumbList.

Needs Ankit: traffic dipped back (6 page views, 0 guest roasts) — the drafts from the last weeks only help once posted. No Saturday health task exists; recreate it if you want the twice-weekly checks. Still open: resume-builder "inferred metrics" prompt fix, Google Search Console, leaked password protection.

## 2026-12-02 — weekly run

Metrics (7d to Dec 2): 48 users (+3 vs 45 on Nov 25) · 3 signups (Nov 25: 3) · 0 generations (last 2026-09-19) · 0 users generating · 10 page views (Nov 25: 6) · 0 guest_roast events (Nov 25: 0; 1 all-time).

Health: prod READY on main HEAD (9210ac2) before this run. /, /blog, /resume-roast, /salary-checker-free fetched live via the Vercel fetch tool: one H1, own title + canonical, no stale pricing or error text. No Vercel runtime errors in 7d; no edge-function log entries in 24h (first log query hit a transient backend error; retry returned 0 rows). Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 28 routes, one H1, no page errors.

Shipped:
- Post: /blog/how-long-should-a-resume-be + OG card (b701543). Links to /resume-roast (no sign-up).
- Improvement: landing page /resume-summary-generator → /resume-builder, prerendered with FAQ JSON-LD, OG card, footer + SEO-links entry; posts whose tool is the resume builder now show it as their related landing instead of /ats-resume-checker (0036c66). Prerendered pages are static files, so no vercel.json rewrite needed.
- marketing/2026-12-02.md (5de32e1), deploy dpl_B4TGKG84zmpvVnH2zi4ixUAyftg8 READY, post and landing page live with og:image.

Noticed: the new page's FAQ tells users to check every number, because the builder prompt still asks Gemini to infer metrics.

Needs Ankit: post the drafts (traffic is ~10 views/week, guest roast unused 2 weeks running); OK the resume-builder "inferred metrics" prompt fix; Google Search Console; leaked password protection; recreate the Saturday health task if wanted.

## 2026-12-09 — weekly run

Metrics (7d to Dec 9): 48 users (+0 vs 48 on Dec 2) · 0 signups (Dec 2: 3; first zero week since logging began) · 0 generations (last 2026-09-19) · 0 users generating · 0 page views (Dec 2: 10; last page_view 2026-11-30) · 0 guest_roast events (Dec 2: 0; 1 all-time).

Measurement note: the `page_view` event is only fired by the signed-in Dashboard and Aura Agent pages (useAnalytics in Dashboard.tsx, AuraAgent.tsx), so it counts signed-in visits, not public traffic. Public traffic is not measured anywhere: the Vercel Web Analytics API returns "Web Analytics not found" for the project, so it is not enabled. Earlier "page views" figures in this log are signed-in dashboard visits.

Health: prod READY on main HEAD (8e44598) before this run. /, /blog, /resume-summary-generator, /linkedin-profile-review fetched live via the Vercel fetch tool: one H1, own title + canonical, no stale pricing or error text. No Vercel runtime errors in 7d; no edge-function 5xx in 24h. Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 28 routes, one H1, no page errors.

Shipped:
- Post: /blog/explain-gap-in-resume + OG card (258f976). Links to /resume-roast (no sign-up).
- Improvement: landing page /linkedin-headline-generator → /linkedin-roaster, prerendered with FAQ JSON-LD, OG card, footer + SEO-links entry (055cace). Copy matches what the roaster actually returns (headline rating, critique, one rewrite) and says it needs About + experience too.
- marketing/2026-12-09.md (3736310), deploy dpl_9SrcvQFKFEXMGB5RLVHumgfAj1wt READY, post and landing page live with og:image.

Needs Ankit: turn on Vercel Web Analytics (Project → Analytics → Enable; free on Hobby) so public traffic is measured at all. Zero signups and zero signed-in visits this week; post the drafts. Still open: resume-builder "inferred metrics" prompt fix, Google Search Console, leaked password protection, Saturday health task.

## 2026-12-16 — weekly run

Metrics (7d to Dec 16): 51 users (+3 vs 48 on Dec 9) · 3 signups (Dec 9: 0) · 0 generations (last 2026-09-19) · 0 users generating · 9 signed-in page views (Dec 9: 0) · 0 guest_roast events (Dec 9: 0; 1 all-time). Public traffic still unmeasured: Vercel Web Analytics API still returns "Web Analytics not found".

Health: prod READY on main HEAD (92ad6a7) before this run. /, /blog, /linkedin-headline-generator, /ats-resume-checker fetched live via the Vercel fetch tool: 200, one H1, own title + canonical, no stale pricing or error text. No Vercel runtime errors in 7d; no edge-function 5xx in 24h. Advisors unchanged (leaked password protection off; 6 SECURITY DEFINER WARNs, verified safe Oct 26). Smoke test: 29 routes, one H1, no page errors. No regressions to fix.

Shipped:
- Post: /blog/questions-to-ask-at-end-of-interview + OG card (8768cb7). Links to /interview-prep; 25 questions grouped by audience. First draft teaser had escaped double quotes, which the prerender regex (`[^"]+`) can't match, so the post would have silently missed prerendering; reworded. Keep teasers free of double quotes.
- Improvement: /blog client-side title and description now match the prerendered ones, so the title no longer changes after hydration (b028af9).
- marketing/2026-12-16.md (468254a), deploy dpl_4XNzeGHewnQFoGB9Sdd8FuKhApdZ READY, post live with og:image.

Needs Ankit: enable Vercel Web Analytics (Project → Analytics → Enable; free on Hobby) — still the blocker for knowing whether anything works. Post the drafts. Still open: resume-builder "inferred metrics" prompt fix, Google Search Console, leaked password protection, Saturday health task.
