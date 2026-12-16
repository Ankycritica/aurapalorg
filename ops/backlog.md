# AuraPal backlog

## Blog keywords (one per run, top first)

- [x] resume bullet points examples — /blog/resume-bullet-points-examples
- [x] how to write a cover letter — /blog/cover-letter-that-gets-read
- [x] star method interview answers — /blog/star-method-interview-answers
- [x] resume summary examples (by career stage) — /blog/resume-summary-examples
- [x] how to answer "tell me about yourself" — /blog/tell-me-about-yourself-answer
- [x] salary negotiation email template — /blog/salary-negotiation-email-template
- [x] career change resume (no direct experience) — /blog/career-change-resume
- [x] what to put in LinkedIn About section (examples) — /blog/linkedin-about-section-examples
- [x] how long should a resume be in 2026 — /blog/how-long-should-a-resume-be
- [x] how to explain a gap in your resume — /blog/explain-gap-in-resume
- [x] questions to ask at the end of an interview — /blog/questions-to-ask-at-end-of-interview
- [ ] how to follow up after an interview (email templates)
- [ ] skills to put on a resume (by role)
- [ ] how to validate a startup idea before building
- [ ] entry level resume with no experience

## Next improvements (frontend/content, top first)

- [x] Per-page OG images — `scripts/generate-og-images.mjs` → `public/og/` (2026-10-21)
- [x] Stop polling `check-subscription` — now once per signed-in user per page load (2026-10-28)
- [x] "Related guides" block on each blog post — 2 posts (same tool first) + matching landing page (2026-11-11)
- [x] RSS feed `/rss.xml` generated in `scripts/prerender.mjs` + `<link rel="alternate">` on every prerendered page (2026-11-18)
- [x] Breadcrumb JSON-LD on every prerendered page except home, in `scripts/prerender.mjs` (2026-11-25)
- [x] Landing page `/resume-summary-generator` → /resume-builder, prerendered, in footer + SEO links; resume-builder posts now link it as their related landing (2026-12-02)
- [x] Landing page `/linkedin-headline-generator` → /linkedin-roaster, prerendered, in footer + SEO links (2026-12-09)
- [x] /blog client-side title + description now match the prerendered ones (2026-12-16)
- [ ] Lighthouse pass on `/`: fix any accessibility issues (contrast, alt text, button labels)
- [ ] Track public page views: once Ankit enables Vercel Web Analytics, check `/_vercel/insights` loads and switch the weekly page-view metric to Vercel's count (Supabase `page_view` only covers signed-in pages)

## Needs Ankit (agent must not do these)

- [ ] **Still unmeasured, still flat (Dec 16):** Vercel Web Analytics is still not enabled (API: "Web Analytics not found"), so public traffic is unknown. Signed-in data: 3 signups (Dec 9: 0), 9 signed-in page views (Dec 9: 0), 0 guest roasts for the 4th week running, 0 generations since Sep 19. Enabling analytics is the single most useful step: without it nobody can tell whether the 14 posts or the drafts bring anyone.
- [ ] **Public traffic is not measured (Dec 9):** Supabase `page_view` only fires on the signed-in Dashboard/Agent pages, and Vercel Web Analytics is not enabled for the project (API: "Web Analytics not found"). Enable it in Vercel → aurapalorg → Analytics (free on Hobby). Until then there is no way to tell whether posts or drafts bring visitors. This week: 0 signups (first zero week), 0 signed-in visits, 0 guest roasts.
- [ ] **Usage still flat (Dec 2):** 10 page views (Nov 25: 6), 0 guest roasts for the 2nd week running, 3 signups, 0 generations since Sep 19. Posting the drafts is still the only lever that has moved anything.
- [ ] **Resume builder prompt invents metrics:** `ResumeBuilder.tsx` tells Gemini to "add inferred metrics where missing", so users can get made-up numbers on their resume. Proposed: change to "suggest where a metric would help, as [add number], never invent one". Frontend-only, but it changes tool output, so the agent is waiting for Ankit's OK (noticed 2026-11-18). More pressing now that /resume-summary-generator sends traffic to the builder; that page's FAQ tells users to check every figure.
- [ ] **Usage dipped (Nov 25):** 6 page views (Nov 18: 16), 0 guest roasts (Nov 18: 1), 3 signups, still 0 generations since Sep 19. No Saturday scheduled task exists (only the Wednesday one), which explains the missing Saturday runs; recreate it if you want them.
- [ ] **Usage is flat (Nov 18):** first-ever guest roast this week (1), 16 page views (Nov 11: 4), 3 signups, still 0 generations since Sep 19. No Saturday health run was logged for Nov 14 — check the scheduled task fired.
- [ ] **Usage is flat (still, Nov 11):** 0 generations since Sep 19, 0 guest roasts since the Oct 21 launch, 4 page views in the week to Nov 11 (23 on Oct 28). No runs were logged Nov 4/7 — check the scheduled tasks are firing.
  Earlier note: 0 generations since 2026-09-19 and only 1 signup and 4 tracked page views in the week to Oct 21. Content alone won't move this soon; the guest-try item below and posting the marketing drafts are the levers.

- [x] **Guest try without signup** — shipped 2026-10-21 at Ankit's request: /resume-roast is public, one roast per visitor via the `guest-roast` edge function (per-IP 2/24h, global 200/24h, counted as `guest_roast` in analytics_events). Next: watch guest_roast → signup conversion; consider the same for the LinkedIn roaster.
- [ ] Verify the site in Google Search Console and submit `https://www.aurapal.org/sitemap.xml` (Bing is already verified via BingSiteAuth.xml)
- [ ] Enable Supabase Leaked Password Protection (still flagged by advisors on 2026-10-21)
- [x] Review 6 SECURITY DEFINER functions — verified 2026-10-26: all six check `auth.uid()` against `p_user_id`, so a signed-in user cannot read another user's data. The advisor WARN is expected; no change needed.
- [ ] Set Supabase Auth Site URL to https://www.aurapal.org
- [ ] Rotate keys/tokens that were pasted in chat
