export type Post = {
  slug: string;
  title: string;
  teaser: string;
  date: string;       // ISO
  /** Optional <title> override when "title — AuraPal" would exceed 60 chars. */
  seoTitle?: string;
  readingMinutes: number;
  tool?: { label: string; to: string };
  /** Lightweight markdown: ##, ###, **bold**, - bullets, 1. numbered, > quote */
  body: string;
};

export const posts: Post[] = [
  {
    slug: "ats-resume-guide",
    title: "What an ATS actually does to your resume",
    teaser:
      "Applicant tracking systems are parsers, not gatekeepers with opinions. Understanding what they can and cannot read explains most silent rejections.",
    date: "2026-09-16",
    readingMinutes: 7,
    tool: { label: "Score your resume", to: "/resume-roast" },
    body: `
Most resume advice about ATS is written by people who have never seen one. The result is a folklore of rules — never use columns, never use a template, stuff in keywords — that is partly true, mostly stale, and rarely explained.

Here is what is actually happening.

## An ATS is a database, not a judge

An applicant tracking system is software a company uses to store and search applications. Greenhouse, Lever, Workday, iCIMS, Taleo. When you upload a resume, three things happen:

1. The file is **parsed** — converted from PDF or DOCX into structured fields: name, email, employment history, education, skills.
2. The parsed record is **stored** against the job requisition.
3. A recruiter **searches and filters** that database, usually by keyword and sometimes by knockout questions you answered in the form.

Note what is missing. In the overwhelming majority of setups there is no algorithm scoring you out of 100 and auto-rejecting you. The "75% ATS score" that resume tools sell you is not a number any real ATS produces.

The rejection is real. The mechanism is just more boring than the myth: **your resume parsed badly, so you never appeared in the recruiter's search results.**

## Where parsing actually fails

Parsers are pattern matchers. They look for conventional structures and give up gracefully — which is to say, silently — when they cannot find them.

**Dates in unusual formats.** \`2021–Present\` parses. \`'21 – now\` frequently does not. If the parser cannot read your dates, your years of experience come through as zero, and any filter on experience drops you.

**Job titles buried in prose.** A parser expects the title near the company and the dates. If your heading reads *"I spent three wonderful years at Acme doing product work"*, there is no title field to extract.

**Text inside images.** A resume exported as an image-based PDF — common when people export from design tools — contains no selectable text. The parser extracts nothing. This is the single most catastrophic failure, and it is invisible to you because the file looks perfect on screen.

**Headers and footers.** Some parsers ignore them entirely. Contact details placed only in a header can vanish.

**Tables and multi-column layouts.** Modern parsers handle these far better than they did five years ago, but reading order can still scramble. A two-column layout where the left column is skills and the right is experience sometimes interleaves into nonsense.

> A quick test: open your PDF, select all, copy, and paste into a plain text editor. What you see is roughly what the parser sees. If it is empty, jumbled, or missing your job titles, that is your problem — not your experience.

## Keywords: the part that is true

Recruiters search the database. If the requisition says *Kubernetes* and your resume says *container orchestration*, you will not appear in that search.

This is not an argument for keyword stuffing, which fails for a different reason: a human reads the resume once you surface, and a wall of comma-separated technologies reads as desperate.

The workable version is narrower:

- Use the **exact terminology from the job description** for the things you have genuinely done.
- Spell out acronyms once alongside the short form: *Search Engine Optimisation (SEO)*.
- Put your core tools in a dedicated **Skills** section, which parses cleanly into a structured field.
- Match the **job title language** where it is honest to do so. If you were a "Growth Engineer" applying to "Full Stack Engineer" roles, and the work was full stack, say so somewhere.

## What matters more than any of this

Once you surface in the search, a human spends a short time deciding. At that point formatting is irrelevant and content is everything.

The most common failure is bullets that describe duties rather than outcomes:

> Responsible for managing the company's social media accounts.

That sentence tells a reader nothing about whether you are any good. Compare:

> Grew the company's LinkedIn following from 2,000 to 18,000 in eleven months by shifting from product announcements to weekly engineering write-ups, which became the top source of inbound applications.

Same job. One version is a job description; the other is evidence. The structure underneath is simple: **what you achieved, measured how, by doing what.**

Most people resist this because they do not have clean metrics. You usually have more than you think — time saved, error rates, headcount supported, revenue influenced, tickets closed, cycle time. If a number genuinely does not exist, describe the scale and the change instead: *"rebuilt the onboarding flow used by every new customer, cutting setup from a week of back-and-forth to a same-day self-serve process."*

## A short checklist

- Export as a **text-based PDF**. Copy-paste test it.
- One column, conventional section headings: Experience, Education, Skills.
- Contact details **in the body**, not only the header.
- Dates as \`Mon YYYY – Mon YYYY\`.
- Mirror the job description's exact terms for things you have actually done.
- Every bullet: achievement, measure, method.
- Two pages maximum. One if you have under five years of experience.

None of this guarantees an interview. It removes the reasons you were never read.
`,
  },

  {
    slug: "linkedin-headline-mistakes",
    title: "Your LinkedIn headline is doing nothing",
    teaser:
      "Most headlines restate the job title the profile already shows. Here is what recruiters actually search for, and how to use the 220 characters you are given.",
    date: "2026-09-20",
    readingMinutes: 6,
    tool: { label: "Roast my LinkedIn", to: "/linkedin-roaster" },
    body: `
Your headline is the line under your name. It follows you into every search result, every comment you leave, every connection request. It is the most-viewed text you own on the platform, and most people leave it at whatever LinkedIn auto-filled.

## The default is wasted space

By default LinkedIn sets your headline to your current job title and company. Your profile already displays both, directly below, in the experience section. So the default spends your most valuable line repeating information the reader is about to see anyway.

You have around 220 characters. The default typically uses forty of them and communicates nothing new.

## What recruiters actually do

Recruiter search behaves like the ATS search described elsewhere on this blog: it is keyword matching over fields, and the headline is weighted heavily.

So the headline has two jobs, and they pull in slightly different directions:

1. **Be findable** — contain the terms someone would type when looking for a person like you.
2. **Be worth clicking** — say something the next hundred profiles do not.

Most advice optimises for one and ignores the other. A headline of nothing but keywords ranks well and reads like spam. A clever tagline reads well and never surfaces.

## The failure modes

**The restated title.** *"Software Engineer at Acme"* — findable, but identical to thousands of others and adds nothing.

**The vague aspiration.** *"Passionate about building great products | Lifelong learner"* — contains no searchable term and no evidence. Passion is not a differentiator; everyone claims it.

**The pipe soup.** *"Marketing Manager | Growth Hacker | Content Strategist | Coffee Lover | Dog Dad"* — the first three dilute each other, and the last two tell a hiring manager you had nothing more relevant to say.

**The open-to-work plea.** *"Seeking new opportunities in..."* — this reads as availability rather than capability. Use LinkedIn's Open To Work setting for that; it is a field, not a headline.

## A structure that works

Something like:

**[What you do] · [who you do it for or with what] · [evidence or specificity]**

Concrete examples:

> Backend engineer · Go and Postgres at scale · built the payments pipeline handling 2M daily transactions at Acme

> Product marketer for developer tools · turn technical docs into launches that sales can actually use

> Data analyst · SQL, dbt, Looker · I make dashboards executives open more than once

Each contains searchable terms. Each says something specific enough that a reader learns something they could not have guessed.

## The About section, briefly

The same discipline applies. The most common About section opens with *"I am a results-driven professional with a passion for..."* — a sentence that could belong to anyone in any field.

Open with something only you would write. A specific problem you like solving, a concrete thing you built, an opinion you hold about your craft. LinkedIn truncates after roughly three lines before the "see more" fold, so the hook has to land early.

End with what you want the reader to do — get in touch, view a portfolio, read your writing. Surprisingly few profiles say.

## The honest limit

A headline will not compensate for an absent track record, and no phrasing makes an unrelated background relevant. What it does is make sure the experience you do have gets found and read, instead of losing to someone less qualified who wrote a clearer line.

That is a small edge. It is also close to free, and it takes ten minutes.
`,
  },

  {
    slug: "salary-benchmark-negotiation",
    title: "How to find out if you're underpaid — and what to do about it",
    teaser:
      "Most salary advice assumes you already know your market rate. Here is how to establish it from real data, and how to raise it without ultimatums.",
    date: "2026-09-24",
    seoTitle: "How to Find Out If You're Underpaid — AuraPal",
    readingMinutes: 8,
    tool: { label: "Check my salary", to: "/salary-check" },
    body: `
Pay is the one number most affected by information asymmetry. Your employer knows what the role is budgeted at, what your peers earn, and what the market pays. You typically know one data point: your own salary.

Closing that gap is most of the work.

## Where real numbers come from

Treat sources by how close they are to an actual transaction.

**Job postings with disclosed ranges** are the strongest public signal. Pay transparency laws in several US states, and comparable rules elsewhere, now require employers to publish a range. That range is what the company is prepared to pay *today* for someone at your level in that location. Aggregators like Adzuna and Levels.fyi expose this at scale.

**Levels.fyi and similar self-reported databases** are good for large tech companies with structured levelling, weak for small firms and non-technical roles. Reporting skews toward people pleased with their offers.

**Glassdoor and Payscale** average across seniority and geography in ways that flatten real differences. Directionally useful, rarely precise.

**Recruiters** will often tell you the band for a live role if you ask directly. This is the least-used and most reliable source available to most people.

**AI salary estimates — including ours — are not data.** A language model has no live compensation database. It produces a plausible number from training data that may be years stale. This is why AuraPal's salary tool pulls actual advertised ranges from live job listings and tells you the sample size, rather than letting the model invent percentiles. When real data is not available for your role and location, it says so instead of guessing.

## Read the distribution, not the average

A single "average salary" figure hides what you need. Ask for percentiles:

- **P25** — the bottom quarter. Below this you are underpaid for the role almost regardless of circumstances.
- **P50 (median)** — the middle. A reasonable target for solid performance at the expected level.
- **P75** — strong. Usually requires scarce skills, a high-cost location, or a well-funded employer.
- **P90** — the top tenth. Senior specialists, competing offers, or companies paying above market deliberately.

Your position in that spread, adjusted for location and company type, is the actual answer to "am I underpaid".

## The factors that legitimately move the number

Before concluding you are being exploited, account for:

**Location.** Cost-of-labour differences are large and mostly real. A London or Bay Area band is not comparable to a regional one.

**Company model.** In an agency or consultancy your salary is a cost against billable revenue; there is structural pressure to keep it low. In a product company engineering is tied to the revenue it creates. This single factor often explains a large gap between two people doing similar work.

**Stage and funding.** Early-stage startups trade cash for equity. Whether that trade was good depends on an outcome neither of you can see yet.

**Tenure.** The uncomfortable one. Internal raises usually track a percentage of your existing salary, while external offers track the market. Stay long enough without a re-levelling and your pay drifts below what the same company would pay to hire you today. This is not malice; it is arithmetic.

## Asking, without ultimatums

Once you have a number, the conversation is more ordinary than people expect.

**Separate it from the performance review.** Review cycles are about ratings against a fixed budget. A compensation conversation works better as its own meeting, ideally a couple of months before the cycle when budgets are still being shaped.

**Lead with market data, not need.** Personal costs are real but are not a reason your role is worth more. Compare the role to the market.

> "I've been looking at what this role pays elsewhere. Postings for the same scope in this city are running around X to Y, and I'm currently at Z. I'd like to talk about closing that gap."

**Name a number.** If you do not, someone else will, and it will be lower. Ask near P75 if your evidence supports it; you will likely settle nearer P50.

**Bring evidence of scope, not effort.** Hours worked are not an argument. What you own now that you did not a year ago is.

**Have a real answer to "or else?"** — even if you never say it. The strongest position is being genuinely employable elsewhere. You do not need to threaten; you need to have interviewed recently enough to know your options.

**Accept that the first answer is often "not now."** Budgets are set in cycles. "Not now" plus a specific date and a defined bar is a real outcome. "Not now" with nothing attached, twice, is information about whether to stay.

## If the gap does not close

Sometimes the number is structural — the company does not pay that band for that role, and no conversation changes it. That is worth knowing early rather than discovering after three more years of drift.

The largest single-step pay increases most people ever get come from changing employer. That is not advice to leave. It is the reason to know your market rate whether or not you intend to use it.
`,
  },

  {
    slug: "resume-bullet-points-examples",
    title: "Resume bullet points: 15 before-and-after examples",
    teaser:
      "Most weak bullets describe a duty. Strong ones describe a result. Fifteen real rewrites across roles, and the one formula behind all of them.",
    date: "2026-10-15",
    readingMinutes: 6,
    tool: { label: "Rewrite my bullets", to: "/resume-roast" },
    body: `
A recruiter spends seconds on a first pass. In that time they are not reading your bullets so much as scanning them for one thing: evidence that you changed something.

Most bullets fail that scan because they describe a job description, not a person doing it well.

## The formula

Every rewrite below follows the same shape:

> **Action verb + what you did + measurable result + how (optional)**

If you can only fit three of the four, drop the "how". Never drop the result.

When you genuinely have no number, use scale (team size, budget, users, volume), time (how much faster), or a before/after state ("from manual to automated").

## Operations and admin

1. **Before:** Responsible for scheduling meetings.
   **After:** Coordinated calendars for a 5-person leadership team, cutting double-bookings from weekly to near zero.
2. **Before:** Handled vendor invoices.
   **After:** Processed 300+ vendor invoices a month and cleared a 6-week payment backlog in 3 weeks.
3. **Before:** Managed office supplies.
   **After:** Renegotiated two supplier contracts, reducing office supply spend 18% year over year.

## Sales and customer success

4. **Before:** Worked with clients to grow accounts.
   **After:** Expanded 14 mid-market accounts, adding $420K in annual recurring revenue.
5. **Before:** Answered customer support tickets.
   **After:** Resolved 60+ tickets a day with a 96% satisfaction score, highest on a team of nine.
6. **Before:** Did cold outreach.
   **After:** Built a 1,200-contact outbound list and booked 38 qualified demos in one quarter.

## Engineering and data

7. **Before:** Worked on the backend API.
   **After:** Rebuilt the order API in Go, cutting p95 latency from 900ms to 180ms.
8. **Before:** Wrote reports for management.
   **After:** Automated 12 weekly KPI reports in Tableau, saving the analytics team 6 hours a week.
9. **Before:** Fixed bugs.
   **After:** Closed 140 production bugs in 6 months and added regression tests that dropped repeat incidents by half.

## Marketing and content

10. **Before:** Managed social media accounts.
    **After:** Grew LinkedIn followers from 2K to 11K in 9 months with a three-posts-a-week editorial calendar.
11. **Before:** Wrote blog posts.
    **After:** Wrote 40 SEO articles that now drive 22% of organic signups.
12. **Before:** Ran email campaigns.
    **After:** Redesigned the onboarding email sequence, lifting trial-to-paid conversion from 9% to 13%.

## Students and early career

13. **Before:** Group project for marketing class.
    **After:** Led a 4-person team to build a go-to-market plan for a local café; owner adopted 3 of our 5 recommendations.
14. **Before:** Worked at a restaurant.
    **After:** Trained 6 new servers and handled 40-cover Friday shifts as the youngest shift lead.
15. **Before:** Volunteer tutor.
    **After:** Tutored 12 students in algebra weekly; 10 passed the state exam, up from 5 the year before.

## Three checks before you send

- **Read only the first four words of each bullet.** If they are "Responsible for", "Helped with" or "Worked on", rewrite.
- **Count the numbers.** Aim for a number in at least half your bullets.
- **Cut anything a person in the same job would also write.** Those lines are the job description, not you.

If you want a second opinion on which of your bullets are weakest, paste your resume into a roast and look at the bottom three first. Fixing your worst bullets helps more than polishing your best ones.
`,
  },

  {
    slug: "cover-letter-that-gets-read",
    title: "How to write a cover letter a hiring manager will actually finish",
    teaser:
      "Most cover letters restate the resume in longer sentences. A short letter that answers the job post's top two needs works better, and takes less time.",
    date: "2026-10-15",
    seoTitle: "How to Write a Cover Letter That Gets Read — AuraPal",
    readingMinutes: 5,
    tool: { label: "Write my cover letter", to: "/cover-letter" },
    body: `
A cover letter has one job: give the reader a reason to open your resume with interest instead of suspicion. It does not need to tell your life story, and it should not repeat your resume in paragraph form.

## Start from the job post, not from yourself

Before writing anything, reread the posting and underline the two or three requirements that appear first or most often. Those are what the hiring manager is worried about. Your letter should answer those worries directly.

A useful test: if you could send the same letter to another company by changing the name, it is not specific enough.

## A structure that works

**Opening (1–2 sentences).** Name the role and the single most relevant thing about you. Skip "I am writing to apply for".

> Your posting for a Product Analyst asks for someone who can turn messy event data into decisions. That has been most of my last two years.

**Proof (one short paragraph per requirement, two at most).** One concrete example each, with a result.

> At Contoso I rebuilt our activation funnel from raw event data and found 38% of new users stalled on one permissions screen. The fix lifted week-one activation from 41% to 52%.

**Close (1–2 sentences).** Suggest a next step and stop.

> I'd welcome 20 minutes to talk about what your onboarding data looks like today.

That is usually 150–250 words. Shorter is fine.

## Phrases to delete on sight

- "I am a passionate, results-driven team player" — everyone says this, so it carries no information.
- "I believe I would be a great fit" — show the fit instead.
- "Please find attached my resume" — they know.
- Anything starting with "As you can see from my resume".

## When a cover letter matters most

- You are **changing fields**, and your resume alone does not explain why.
- The role is at a **small company** where the hiring manager reads every application.
- There is a **gap or an unusual move** you want to frame before someone else does.

For large-company roles with an optional cover letter field, a short, specific letter still helps, but a strong resume matters more. Spend your time accordingly.

## Using AI without sounding like AI

AI drafts go generic when the input is generic. Give the generator the actual job description and two real achievements with numbers, then edit the result: remove any sentence you would not say out loud, and make sure every claim is one you can defend in an interview.
`,
  },

  {
    slug: "star-method-interview-answers",
    title: "STAR interview answers that don't sound rehearsed",
    teaser:
      "The STAR method keeps behavioral answers specific, but most people spend too long on the setup. How to build six stories that answer forty questions.",
    date: "2026-10-15",
    readingMinutes: 6,
    tool: { label: "Prep my interview", to: "/interview-prep" },
    body: `
Behavioral questions ("Tell me about a time you...") are designed to see how you actually behave, using past behavior as evidence. STAR — **Situation, Task, Action, Result** — is the standard structure for answering them, and it works. The common failure is proportion, not structure.

## Get the proportions right

A good two-minute answer spends roughly:

- **Situation + Task:** 20 seconds. Just enough context to follow.
- **Action:** 60–70 seconds. What *you* did, in order, with your reasoning.
- **Result:** 20–30 seconds. A number or a clear before/after, plus what you learned.

Most rehearsed-sounding answers invert this: a long story about the company and the project, a vague "we worked together to fix it", and no result.

## Say "I", not "we"

Interviewers are hiring you, not your old team. "We migrated the database" tells them nothing about your part. "I wrote the migration plan, ran the dry runs and handled the cutover at 2am" does.

Credit the team briefly, then describe your own decisions.

## Build a story bank, not a script

You do not need forty answers for forty questions. You need **six to eight strong stories** that each cover several themes:

1. A time you **delivered under pressure** or a tight deadline
2. A time you **failed or made a mistake** and what changed afterwards
3. A **conflict or disagreement** with a colleague or manager
4. A time you **led or influenced** without formal authority
5. A time you **improved a process** or found a better way
6. A time you dealt with **ambiguity** or incomplete information
7. Your **proudest result**, with numbers

For each story, write five bullet points: one for situation, one for task, two for action, one for result. Then practise telling it out loud from those bullets only. That is what stops it from sounding memorised.

## Prepare for the follow-up

Strong interviewers dig. After your answer, expect:

- "What would you do differently?"
- "What did your manager think?"
- "How did you measure that?"

Have one honest sentence ready for each. "I'd validate the entry point with five users before building it" is better than claiming the project was flawless.

## Example

**Question:** Tell me about a time you shipped something users didn't adopt.

**Situation:** Our budgeting feature had 4% adoption a month after launch.
**Task:** I owned finding out why within two sprints.
**Action:** I ran 12 user calls and pulled session recordings. The feature worked fine; people just could not find it, because the entry point was buried in Settings. I proposed moving it to the home screen and wrote the spec.
**Result:** Adoption rose to 19% in six weeks. Since then I test where an entry point goes with five users before we build anything.

That is under ninety seconds, and every sentence is about a decision.
`,
  },

  {
    slug: "resume-summary-examples",
    title: "Resume summary examples for every career stage",
    teaser:
      "A resume summary is three lines that tell a recruiter what to look for next. Twelve examples from student to career changer, and how to write yours.",
    date: "2026-10-21",
    readingMinutes: 6,
    tool: { label: "Write my summary", to: "/resume-builder" },
    body: `
The summary is the first thing a recruiter reads and the last thing most people write. It usually shows: three lines of adjectives — hard-working, detail-oriented, passionate — that could belong to anyone.

A good summary does a narrower job. It tells the reader **what you are, what you are best at, and what to look for in the rest of the page.** If it does that in three lines, it has earned its space.

## Summary or objective?

An objective says what you want. A summary says what you offer. Recruiters are hiring for their need, not yours, so in almost every case the summary wins.

The one exception is a career change, where a single line of intent helps the reader understand why your history does not match the job title. Even then, keep it inside a summary that leads with what you bring.

## The three-line structure

Every example below follows the same shape:

1. **Who you are, in the employer's language.** Your target title and level, plus years of experience if they help.
2. **Your strongest proof.** One or two results, with numbers where you have them.
3. **What you are bringing to this role.** The skills or domain the job post asks for that you can back up below.

Write it last, after your bullets are finished. The summary should be a trailer for the resume, so it is much easier to write once you know what the best scenes are.

## Students and new graduates

You do not have years of experience, so lead with what you studied, what you built, and what you are aiming for.

1. *Computer science graduate with two internships in backend development. Built a course-scheduling API in Python used by 400 students at my university. Looking for a junior backend role working with Python, PostgreSQL and cloud deployment.*
2. *Marketing student with hands-on campaign experience from a part-time role at a local gym, where I ran the Instagram account and launched a referral offer. Comfortable with Canva, Meta Ads Manager and basic Google Analytics.*
3. *Finance graduate with a CFA Level I pass and a summer analyst internship building three-statement models for mid-market deals. Strong in Excel, financial modelling and writing clear investment memos.*

Note what is missing: no "eager to learn", no "team player". Every phrase is a fact the interviewer can ask about.

## Early career (2 to 5 years)

At this stage, the summary should show you are past learning the job and starting to own outcomes.

4. *Customer success manager with four years in B2B SaaS, managing a book of 40 mid-market accounts. Cut churn on my book by a third in one year by introducing quarterly business reviews. Strong in onboarding design, renewals and Salesforce.*
5. *Frontend engineer with three years building React and TypeScript products. Led the rebuild of a checkout flow that reduced drop-off, and set up the team's component library. Looking for a product-focused team where design and engineering work closely.*
6. *Operations coordinator with three years in logistics, scheduling deliveries across two warehouses. Automated our dispatch spreadsheet into a shared tool that removed a daily hour of manual work. Experienced with inventory systems, vendor management and reporting.*

## Mid-career and senior

The reader now wants scope: how big were the teams, budgets, systems or markets you were responsible for?

7. *Product manager with eight years in fintech, most recently owning payments for a consumer app. Launched instant payouts and led a cross-functional team of twelve. Strong in pricing, compliance-heavy delivery and turning customer research into roadmaps.*
8. *Data engineering lead with ten years of experience building analytics platforms. Moved a company from nightly batch jobs to near-real-time pipelines and grew the data team from two to seven. Experienced with Spark, dbt, Airflow and cost control on cloud warehouses.*
9. *Registered nurse with nine years in emergency care, including four as charge nurse on a 30-bed unit. Trained new graduate nurses and led the rollout of a new triage protocol. Calm under pressure, strong in patient communication and clinical documentation.*

## Career changers

Here the summary has to do extra work: connect the old world to the new one so the reader does not have to.

10. *Former high school teacher moving into instructional design. Designed and delivered a full year of curriculum for 150 students a year and built the department's online course materials. Completed a certificate in learning experience design and comfortable with Articulate 360.*
11. *Retail store manager transitioning into operations management. Ran a store with 25 staff, owned the budget and rota, and improved stock accuracy through weekly cycle counts. Bringing people management, scheduling and inventory control to a warehouse or supply chain role.*
12. *Journalist moving into content marketing. Seven years writing to deadline for regional and national outlets, with experience interviewing experts and explaining complex topics simply. Now building SEO and analytics skills through freelance content projects.*

The pattern in all three: name the transferable skill in the target field's vocabulary, then point at evidence. "Classroom management" becomes "people management"; "lesson planning" becomes "curriculum design".

## Five mistakes that make a summary forgettable

- **Adjectives without evidence.** "Results-driven" is a claim. "Cut churn by a third" is evidence. Replace each adjective with the fact that made you think of it.
- **Writing in the first person throughout.** Drop "I am" and "I have". Resume summaries are written in implied first person, which saves space.
- **Going past four lines.** If it becomes a paragraph, a recruiter will skip it. Cut the weakest clause.
- **One summary for every job.** Swap the third line for each application so it mirrors the two or three skills the job post emphasises.
- **Promising what the resume does not show.** If the summary says "leadership", the reader will look for a leadership bullet below. Make sure it is there.

## A quick way to write yours

Open the job description and highlight the job title and the three skills mentioned most. Then answer three questions in one sentence each:

1. What is your current or target title, and how long have you done this kind of work?
2. What is the single result you would most want an interviewer to ask about?
3. Which of the highlighted skills can you prove from the bullets on this page?

Join the three sentences and trim. That is your summary. Read it out loud: if it sounds like it could describe a colleague just as well, make the result more specific.

Once you have a draft, put it next to your experience section and check that every claim has a bullet that backs it up. A summary that matches the page below it reads as confident. One that does not reads as padding.
`,
  },

  {
    slug: "tell-me-about-yourself-answer",
    title: "How to answer “Tell me about yourself” in an interview",
    teaser:
      "A simple present, past, future structure for the first interview question, with example answers for graduates, experienced hires and career changers.",
    date: "2026-10-28",
    readingMinutes: 7,
    tool: { label: "Prep my interview", to: "/interview-prep" },
    body: `
Almost every interview starts the same way. The interviewer looks up from your resume and says: "So, tell me about yourself."

It sounds like small talk. It is not. It sets the frame for every question that follows, and most people answer it badly — with a life story that starts at school, or a recital of the resume the interviewer is already holding.

The fix is to treat it as what it really is: **a 60 to 90 second pitch for why you are a sensible person to be talking to about this job.**

## What the interviewer is actually asking

Behind the open question are three narrower ones:

1. **Who are you, professionally?** What kind of work do you do, and at what level?
2. **What is the strongest evidence you are good at it?** One or two things worth asking about.
3. **Why are you here?** Why this role, why now, and does it make sense given your history?

An answer that covers those three, briefly, is a good answer. Everything else — hobbies, where you grew up, every job since your first — is optional at best and a distraction at worst.

## The present, past, future structure

The most reliable shape is three short parts, in this order:

- **Present:** what you do now, in one or two sentences. Title, type of company, what you own.
- **Past:** one or two experiences that explain how you got good at it. Pick the ones most relevant to this job, not the most recent ones by default.
- **Future:** why this role is the logical next step. This is where you connect your story to their job description.

Starting with the present matters. It answers the interviewer's first silent question immediately, and it stops you from drifting into a chronological history. The past is there to support the present, not to replace it.

Aim for about 150 to 200 words spoken. That is roughly a minute at a normal pace. If the interviewer wants more, they will ask, and a follow-up question is a better use of time than a monologue.

## Example answers

These are written to be spoken, so they are deliberately plain. Swap the specifics for your own; the structure is what carries over.

### New graduate

> I recently finished a degree in computer science, where I focused on backend systems. In my final year I built a room-booking API for my university's library that students still use, and during a summer internship at a logistics startup I worked on the service that calculated delivery windows — mostly Python and PostgreSQL. What I enjoyed most in both was making slow things fast and reliable. That is why this junior backend role stood out: your team owns the services behind checkout, and the job post mentions performance work, which is exactly the part I want to get better at.

Note what it does not say: no grades, no list of modules, no "I have always been passionate about technology". It names one project and one internship, and ties them to something specific in the job post.

### Experienced hire

> I am a customer success manager at a B2B software company, where I look after about forty mid-market accounts. Before that I spent three years in account management at an agency, which is where I learned to run renewals and handle difficult conversations with clients. The thing I am proudest of in my current role is introducing quarterly business reviews for my accounts — they made it much easier to spot unhappy customers early, and churn on my book dropped noticeably over the year. I am looking for a role where I can do that at a larger scale, which is why the senior position here, with ownership of the onboarding programme, appeals to me.

One sentence of present, one of past, one result, one sentence of future. The result is concrete enough to invite a follow-up, which is exactly what you want.

### Career changer

> For the last six years I have been a secondary school science teacher. A big part of that job, which people don't always see, is designing material: I rewrote our department's whole Year 10 curriculum and built the online course we used during remote teaching. That is the part of the job I have enjoyed most, so over the past year I have been moving deliberately into instructional design — I completed a certificate in learning experience design and built two short e-learning modules for a local charity. This role is a natural next step because you are building training for frontline staff, and explaining complex ideas to people who are busy and not always keen to learn is what I have been doing every day.

For a career changer, the "past" section has a harder job: it has to translate your old work into the new field's vocabulary so the interviewer doesn't have to. Name the transferable skill, then show you have already started acting on the change.

## Mistakes that weaken the answer

- **Reading out your resume.** They have it. Use the answer to choose and connect, not to list.
- **Starting at the beginning.** "I grew up in..." or "After school I..." spends your best thirty seconds on the least relevant material.
- **Being vague about what you do.** "I work in tech" or "I do operations" forces the interviewer to dig. Say your title and what you own.
- **No reason for this role.** An answer that ends with your current job leaves the interviewer to guess why you applied. Always land on the future.
- **Going on too long.** Past two minutes, you are losing them. If you are unsure, stop and let them ask.
- **Over-rehearsing.** Know your three parts and your one result. Do not memorise a script word for word; it sounds recited and falls apart if you are interrupted.

## Tailoring it to each interview

Your present section rarely changes. The past and future sections should, every time.

Before each interview, open the job description and underline the two or three things it emphasises most. Then check your answer:

1. Does the experience you chose for the past section match one of them?
2. Does the future section name something specific about this role or team, rather than a generic "growth opportunity"?
3. Is there at least one detail the interviewer is likely to follow up on, and do you have a good story ready for that follow-up?

That third point is the quiet advantage of a good answer. When you mention one concrete result, the interviewer usually asks about it next — which means the second question of the interview is one you have already prepared. A short STAR-style story behind that result is worth having ready.

## Practise it out loud

The answer only works if it sounds natural, and that comes from saying it, not writing it. Record yourself once on your phone, listen back, and cut anything you would not want to hear twice. Then practise with the follow-up questions your answer invites, so the next five minutes of the interview are as prepared as the first one.
`,
  },

  {
    slug: "salary-negotiation-email-template",
    title: "Salary negotiation email templates (with examples)",
    teaser:
      "Copy-ready emails for countering a job offer, asking for a raise, negotiating benefits and accepting gracefully, plus what to change before you hit send.",
    date: "2026-11-11",
    readingMinutes: 8,
    tool: { label: "Check my salary", to: "/salary-check" },
    body: `
Most negotiation happens over email now. That helps: you get time to think, no awkward silence on a call, and a written record of what was agreed. It also makes it easy to sound apologetic or aggressive by accident. The templates below avoid both. Each is short, polite and asks for something concrete.

Before you use any of them, you need one thing: **a number you can defend.** That means a market range for the role, level and location, ideally from job postings with disclosed salaries rather than from a single website average. Without it, every template below is guesswork with good manners.

## The rules that apply to every negotiation email

**Thank them first, briefly.** One sentence. Gratitude is not weakness; it signals you want this to work.

**Restate your interest.** Recruiters and managers negotiate harder for people they believe will say yes. Make it clear you want the job, or want to stay.

**Name a specific number.** Not "something higher" and not "a bit more". A specific figure anchors the conversation. Round numbers are fine.

**Give one reason, based on the market or the scope of the role.** Not your rent, not your other expenses. Those are real, but they are not why the role is worth more.

**Ask a question at the end.** "Is there flexibility here?" or "Would that be possible?" invites a reply rather than a standoff.

**Keep it under 200 words.** Long negotiation emails read as anxious, and yours may be forwarded, so it should make sense on its own.

## Template 1: Countering a job offer

Use this when you have a written offer and the base salary is below what the market supports.

> Subject: Re: Offer for [Job Title]
>
> Hi [Name],
>
> Thank you for the offer. I'm excited about the role and the team, and I'd like to make this work.
>
> Before I accept, I'd like to discuss the base salary. Based on advertised ranges for [Job Title] roles at a similar level in [City], and the scope we discussed around [one specific responsibility], I was expecting something closer to [Number].
>
> Is there flexibility to move the base to [Number]? If so, I'm ready to move forward.
>
> Best,
> [Your Name]

**What to change:** the specific responsibility should be something the hiring manager actually said in an interview. It shows you listened, and it ties your number to the job rather than to you.

**What to expect:** a common outcome is a partial move, somewhere between the offer and your ask. That is a normal result, not a failure.

## Template 2: Countering when you have a competing offer

Only use this if the other offer is real. Recruiters talk to each other more than candidates assume, and some will ask to see it.

> Subject: Re: Offer for [Job Title]
>
> Hi [Name],
>
> Thanks again for the offer. [Company] is my first choice, and I want to be upfront about where things stand.
>
> I've received another offer with a base salary of [Number]. I'd prefer to join you, and I'm hoping we can close that gap. If you can match [Number], I'm happy to accept this week.
>
> Best,
> [Your Name]

**What to change:** if the other offer is better on equity or bonus rather than base, compare like with like.

## Template 3: Negotiating benefits when salary is fixed

Some employers have hard salary bands, especially in public sector, education and large companies. If the answer on base is a firm no, other things often still move.

> Subject: Re: Offer for [Job Title]
>
> Hi [Name],
>
> I understand the base salary is set by the band for this level, and I appreciate you checking.
>
> Would there be flexibility on any of the following instead?
>
> - A signing bonus of [Number]
> - [Number] additional days of annual leave
> - A start date of [Date]
> - A salary review at six months rather than twelve
>
> Any of these would help me accept with confidence.
>
> Best,
> [Your Name]

**What to change:** pick the two or three items that matter most to you. A list of eight looks like you are shopping.

## Template 4: Asking your manager for a raise

This email is not the negotiation itself. Its job is to get a meeting, with enough context that your manager can prepare and is not ambushed.

> Subject: Time to talk about my compensation
>
> Hi [Manager's Name],
>
> Could we set up 30 minutes in the next couple of weeks to talk about my compensation?
>
> Over the past year my role has grown to include [new responsibility] and [new responsibility]. I've also looked at what similar roles pay in the market, and I'd like to discuss bringing my salary in line with that.
>
> I'd rather raise this now than at review time, so there's room to plan for it.
>
> Thanks,
> [Your Name]

**What to change:** time it a couple of months before your company's review or budget cycle. Once the budget is set, even a supportive manager has little room to move.

**In the meeting itself:** bring the market range, name your number, and describe what you own now that you did not own a year ago. Effort and hours are not the argument; scope is.

## Template 5: Following up after a "not now"

A "not now" with nothing attached is a soft no. A "not now" with a date and a bar is a real commitment. This email turns the first into the second.

> Subject: Following up on our compensation conversation
>
> Hi [Manager's Name],
>
> Thanks for talking through my compensation last week. I understand the timing isn't right for a change this cycle.
>
> To make sure I'm working toward the right things, could we agree on what you'd need to see from me, and a date to revisit this? I was thinking [Month].
>
> Thanks,
> [Your Name]

## Template 6: Accepting after a negotiation

Once you have agreed terms, confirm them in writing before you resign from anything.

> Subject: Re: Offer for [Job Title]
>
> Hi [Name],
>
> Thank you for working with me on this. I'm happy to accept the offer at a base salary of [Number], with [any other agreed item], and a start date of [Date].
>
> Could you send the updated offer letter reflecting these terms? I'll sign as soon as I receive it.
>
> Looking forward to getting started.
>
> Best,
> [Your Name]

## Mistakes that cost people money

**Accepting on the call.** You can be enthusiastic and still say, "Thank you, can I take a day to review the full offer?" That is a normal request.

**Giving a range.** If you say "80 to 90", you have just agreed to 80. Name one number.

**Apologising.** "Sorry to ask" and "I hope this isn't too much" weaken a reasonable request. You are not asking for a favour.

**Negotiating against yourself.** After you send the email, wait. Do not send a second message lowering your number before they have replied.

## Know your number first

Every template here depends on the number in the brackets. Too low leaves money behind; far above market without justification costs credibility. AuraPal's salary checker pulls live advertised salary ranges for your role and location and shows the 25th to 90th percentiles with the sample size, so you can see where an offer actually sits. When real data is not available for a role, it says so rather than guessing. It is free, and it is a sensible five minutes before you send any of the emails above.
`,
  },
  {
    slug: "career-change-resume",
    title: "How to write a career change resume with no direct experience",
    teaser:
      "Changing fields without the matching job title? How to lead with transferable evidence, pick the right format and rewrite old bullets for a new reader.",
    date: "2026-11-18",
    seoTitle: "Career Change Resume With No Direct Experience — AuraPal",
    readingMinutes: 7,
    tool: { label: "Build my resume", to: "/resume-builder" },
    body: `
A career change resume has one job that a normal resume does not: it has to explain, in the six or seven seconds a recruiter spends on a first pass, why someone without the obvious title is still worth a conversation.

Most career changers lose that moment in the same way. They submit the resume they already have, with a new objective line on top. The recruiter reads a teacher's resume, or an accountant's resume, applying for a product or data role, and moves on. The experience might be relevant. The document does not show it.

The fix is not to hide your past. It is to **re-describe it in the language of the job you want**, and to put the most transferable evidence where it will be read first.

## Start from the target job, not your history

Before you edit a single line, collect three to five job postings for the role you want. Not one: several, so you can see what repeats. Then list:

1. **The skills every posting mentions.** These are the real requirements.
2. **The tools and terms they use.** "Stakeholder management", "SQL", "roadmap", "pipeline", whatever the field's vocabulary is.
3. **The problems the role exists to solve.** A customer success role exists to keep customers; a data analyst role exists to answer business questions with data.

Now go through your current and past work and mark anything that matches. You are looking for overlap in what you did, not in what your title was. A teacher who built a grading spreadsheet that the whole department adopted has done basic data work and change management. A retail manager who cut staff turnover has done hiring, training and retention.

That overlap is your resume. Everything else is context.

## Pick a format that leads with the overlap

There are three common formats, and career changers are often told to use the "functional" one, which groups skills and hides the timeline. Be careful with it. Recruiters know why people use it, and some applicant tracking systems parse it badly because they expect dates attached to jobs.

A **hybrid format** usually works better:

- **Header** with your target title, not your current one, if you can honestly back it up. "Data Analyst" over "Teacher" is fine if the rest of the page supports it.
- **Summary** of three lines that names the switch and the strongest evidence for it.
- **Relevant skills** section, short and specific, using the terms from the postings.
- **Relevant projects** (optional, but powerful for changers) with real work in the new field.
- **Experience** in reverse chronological order, with bullets rewritten for the new audience.
- **Education and training**, including any courses or certificates that relate to the move.

This keeps the timeline a recruiter expects while making sure the first third of the page is about the job you want.

## Write a summary that names the change

Your summary is where the career change is explained, so do not avoid it. A good one answers: what you have done, what carries over, and what you are moving into.

> Former secondary school maths teacher moving into data analysis. Six years building and maintaining student performance trackers in Excel and Google Sheets, used by a department of twelve. Completed a SQL and Python analytics course and three public projects analysing open datasets.

Notice what is not there: no "passionate", no "seeking an opportunity to grow", no apology. It reads like someone who has already started doing the new job. If you want more patterns, our guide to resume summary examples has versions for career changers at different stages.

## Rewrite bullets for the new reader

Your old bullets were written for people in your old field. They assume context the new reader does not have and highlight things the new reader does not care about. Rewrite each one with two questions in mind: **what did I actually do, and why would someone in the new field care?**

Some before and after examples:

**Teacher to instructional designer**

- Before: Taught Year 10 science to classes of 30.
- After: Designed and delivered a 12-week science curriculum for 150 students a year, rewriting units based on assessment results.

**Hospitality manager to operations**

- Before: Managed restaurant staff and daily service.
- After: Ran daily operations for a 40-cover restaurant with a team of 14, building the rota and stock process that cut weekly food waste.

**Accountant to product analyst**

- Before: Prepared monthly management accounts.
- After: Built monthly reporting packs for the leadership team and answered ad-hoc questions about margin by product line.

The facts did not change. The emphasis did. Only use numbers you can stand behind in an interview; if you do not know the exact figure, describe the scope ("for the whole department", "every month") instead of inventing one. Our resume bullet points guide covers the structure in more detail.

## Fill the gap with projects

The strongest thing a career changer can add is evidence of doing the new work, even unpaid. A short "Projects" section can carry a lot of weight:

- A dashboard or analysis built on a public dataset, with a link.
- A redesigned process or tool you introduced in your current job that resembles the new role.
- Freelance, volunteer or side work in the new field, however small.
- A course project, but only if it produced something real you can show.

Two or three projects with a sentence each on the problem, what you did and the result are worth more than a long list of certificates.

## Common mistakes

**Leading with an objective statement.** "Seeking a role in UX" tells the reader what you want, not why they should want you. Replace it with the summary above.

**Listing every old responsibility.** Cut bullets that have no relevance to the new field. Your resume is not an archive; one or two lines for an unrelated job is enough.

**Keyword stuffing.** Using the posting's terms is good. Pasting a block of skills you cannot discuss is not, and it falls apart in the first interview.

**Hiding dates.** Gaps and unusual timelines are easier to explain than missing dates, which make recruiters assume the worst.

**Sending one version everywhere.** A career change resume should be adjusted for each posting, because the overlap you lead with changes from job to job.

## Check it before you send it

Read the top third of the page as if you were a recruiter in the new field who has never heard of your old one. Can you tell, in a few seconds, what this person wants to do and why they are credible? If not, move the strongest evidence higher.

AuraPal's resume builder can help with the rewriting: upload your current resume, enter the target job title and the skills from the postings you collected, and it rewrites your experience for that role and gives an ATS score with the keywords it thinks are missing. It is free. Treat the draft as a starting point: check every bullet, and remove any number you cannot back up in an interview.
`,
  },
  {
    slug: "linkedin-about-section-examples",
    title: "What to put in your LinkedIn About section (with examples)",
    teaser:
      "A structure for the LinkedIn About section that works for recruiters and search: a hook before the fold, proof, keywords in context and a clear next step.",
    date: "2026-11-25",
    seoTitle: "LinkedIn About Section Examples — AuraPal",
    readingMinutes: 7,
    tool: { label: "Roast my LinkedIn", to: "/linkedin-roaster" },
    body: `
The About section is the only part of your LinkedIn profile written in your own voice. Your headline is a single line, your experience entries are tied to job titles, and your skills are a list. About is the one place where you get to explain who you are, what you are good at and why someone should get in touch.

Most people waste it. The typical About section stays empty, repeats the resume in paragraph form, or opens with a sentence that could belong to anyone: "Results-driven professional with a passion for excellence." Here is what to put there instead, with examples you can adapt.

## What the About section is for

Two kinds of reader see your About section, and it has to work for both.

1. **Search.** Recruiters search LinkedIn by keyword, and the text of your profile, About included, is part of what gets matched. If the terms for the work you want never appear on your profile, you are harder to find.
2. **A person deciding whether to message you.** Once someone lands on your profile, the About section is where they decide if you are worth a conversation. They are skimming, and they will only see the first few lines unless something makes them click "see more".

So the section has to contain the right words, and the first lines have to be good enough that someone keeps reading.

## How long it should be

LinkedIn allows up to 2,600 characters. You do not need all of them. For most people, **150 to 300 words** is enough: long enough to say something specific, short enough that someone actually reads it.

What matters more than total length is the opening. LinkedIn shows only the first couple of lines before the "see more" link, and on a phone that is very little text. Whatever you put there is, for most visitors, the whole About section.

## A structure that works

You do not need a formula, but most strong About sections do the same four things in roughly this order.

**1. A hook that says what you do.** One or two sentences, before the fold, that name your work and something specific about how you do it. Not your title alone. What you actually do, for whom, or the problem you like solving.

**2. Proof.** Two to four sentences or short bullets with concrete evidence: things you built, shipped, fixed, grew or ran. Scope works when you do not have exact numbers: "for a team of twelve", "across three product lines", "every quarter since 2023".

**3. Skills and keywords, in context.** Name the tools, methods and domains you want to be found for, inside real sentences. "I mostly work in SQL, dbt and Looker" reads better and is just as searchable as a pasted keyword block.

**4. A next step.** Tell the reader what you want them to do: get in touch about a kind of role, read your writing, see a portfolio, or ask you about a specific topic. A surprising number of profiles never say.

Write in the first person. "I build" reads like a person; "Jane is a seasoned professional" reads like a press release.

## Examples by situation

These are illustrations of the structure, not templates to copy word for word. Replace every detail with your own, and leave out any number you cannot back up.

**Software engineer**

> I build backend systems that stay boring under load. For the past five years I have worked on payments and billing infrastructure in Go and Postgres, most recently leading the migration of our invoicing service off a legacy monolith.
>
> What I am good at: designing data models that survive product changes, making slow queries fast, and writing the runbook before the incident. I care a lot about observability and on-call that does not burn people out.
>
> Open to senior backend roles in fintech or developer tools. Happy to talk about Postgres performance any time.

**Career changer**

> Former secondary school teacher, now working in data analysis. For six years I built the spreadsheets my maths department used to track student progress, and I found I liked the data work more than the marking.
>
> Since then I have completed a SQL and Python course and published three small analyses of public datasets, linked in the Featured section. I bring something many junior analysts do not: years of explaining numbers to people who did not ask for them.
>
> Looking for junior data analyst roles. Message me if your team needs someone who can turn a messy spreadsheet into a clear answer.

**Recent graduate**

> Computer science graduate interested in machine learning engineering, especially getting models out of notebooks and into production.
>
> My final-year project was a text classification service with a small API and a monitoring dashboard; the code is on my GitHub. I also spent a summer as a teaching assistant for the introductory programming course, which taught me to explain things simply.
>
> Looking for graduate or junior ML and data engineering roles. I am happy to walk through any of my projects.

Each one opens with the work, gives specific proof without inflating it, names searchable skills and ends with the conversation the person wants.

## Mistakes to avoid

**The empty opener.** "Passionate, results-driven professional" uses your most valuable line on words that say nothing. Start with the work.

**The resume in paragraph form.** Listing every job in sentences repeats the Experience section below. Pick the thread that connects your work and tell that instead.

**Keyword stuffing.** A block of thirty comma-separated skills at the bottom reads like spam to a human, and it is the human you are trying to convince. Put the important terms in sentences and trust the Skills section for the rest.

**Writing in the third person.** It sounds distant, and everyone knows you wrote it.

**Claims you cannot support.** "Generated millions in revenue" invites the obvious interview question. Use numbers you can explain, or describe scope instead.

**No ending.** If you are open to roles, say which ones. If you want clients, say what you offer. Make the next step obvious.

## How it fits with the rest of your profile

Your headline is what people see in search results; the About section is what convinces them once they click. They should tell the same story: if your headline says "Backend engineer, payments infrastructure", the About section should open by expanding on exactly that. Our guide to LinkedIn headline mistakes covers the headline side.

## Check yours

Read your current About section and ask three questions. Do the first two lines say what you do? Is there at least one piece of concrete evidence? Would someone searching for the role you want find the words they typed?

If you want a second opinion, AuraPal's LinkedIn roaster is free: paste your headline, About section and experience, and it scores the profile, critiques the About section and suggests a rewrite. You never connect your LinkedIn account. Treat the rewrite as a draft and keep only the parts that are true to you.
`,
  },
  {
    slug: "how-long-should-a-resume-be",
    title: "How long should a resume be in 2026?",
    teaser:
      "One page or two? It depends on your experience and where you apply. A practical rule, the exceptions, and how to cut a resume without losing evidence.",
    date: "2026-12-02",
    seoTitle: "How Long Should a Resume Be in 2026? One or Two Pages",
    readingMinutes: 6,
    tool: { label: "Roast my resume", to: "/resume-roast" },
    body: `
"Keep it to one page" is the most repeated piece of resume advice there is, and it is only half right. Length is not a rule you pass or fail. It is a consequence of a better question: **how much relevant evidence do you have, and how quickly can a reader find it?**

Here is a practical way to decide, and how to cut when you are over.

## The short answer

- **Students, recent graduates and anyone with under about five years of experience:** one page. You rarely have enough relevant material to fill two without padding, and padding is what makes a resume feel long.
- **Mid-career and senior professionals:** two pages is normal and expected. If every line on page two is doing work, nobody will hold it against you.
- **Academic, research, medical and some government roles:** these often ask for a CV rather than a resume. A CV lists publications, grants, teaching and presentations, and can run several pages. Follow what the posting asks for.
- **Three pages or more for a standard industry job:** almost always too long. It usually means old roles, duplicated bullets or a skills list that has grown unchecked.

Notice that none of these is about a page count for its own sake. They are about density. A tight two-page resume beats a cramped one-page resume in tiny type every time.

## Why length matters at all

Two different readers see your resume, and length affects them differently.

**The applicant tracking system** does not care how many pages you have. It parses the text into fields and stores it. A second page does not hurt you there. What hurts you is a layout the parser cannot read, which is a formatting problem, not a length problem.

**The recruiter or hiring manager** does care, indirectly. They skim the top of page one first and decide from there whether to keep reading. If your strongest evidence is on page two, it may never be seen. So the real rule is: **the first half of page one must carry your best material**, whatever the total length.

## Regional differences

Conventions vary by country, so check what is normal where you are applying.

- In the **US and Canada**, one page for early career and two for experienced candidates is the common expectation. Photos, date of birth and marital status are left off.
- In the **UK and Ireland**, the document is usually called a CV even for industry jobs, and two pages is a very common standard.
- In parts of **continental Europe**, two pages is typical, and some countries still expect a photo or a fuller personal details section.
- In **India**, two pages is widely accepted for experienced candidates, while freshers are usually advised to keep to one.

When in doubt, look at the job posting and the company's own careers pages. If they say "one-page resume", that settles it.

## How to cut a resume that is too long

Most long resumes are not long because the person has too much experience. They are long because nothing has been removed in years. Work through these in order.

1. **Trim old roles.** Jobs from more than about ten to fifteen years ago rarely need more than a line each: title, company, dates. Keep detail only if the old role is directly relevant to the job you want now.
2. **Cut duplicate bullets.** If three jobs each have a bullet about "managing stakeholders", keep the strongest and delete the other two.
3. **Remove duties, keep results.** "Responsible for weekly reporting" can go. "Rebuilt the weekly report so it took one hour instead of a day" stays. If you are unsure which is which, our guide to resume bullet points walks through the difference.
4. **Shrink the skills section.** List the skills the posting asks for and that you can back up. Delete generic entries like "Microsoft Office" or "communication" unless the role specifically asks for them.
5. **Drop the objective statement.** Replace it with a two or three line summary, or nothing. The summary should say what you do and for whom, not what you hope to get.
6. **Remove "References available on request".** It is assumed.

Only after all of that should you touch formatting. Shrinking the font below about 10 point or squeezing the margins to fit is a false economy: the page gets harder to read, which defeats the purpose of making it shorter.

## What should never be cut

Some things earn their space even when you are tight on room.

- **Your most recent role, in full.** This is the first thing a reader checks.
- **Numbers you can explain.** A measured result is the most persuasive line on a resume. Keep it, as long as it is real and you can talk about it in an interview.
- **Keywords from the posting.** If the job asks for a specific tool or certification and you have it, it needs to appear in the text, not just in your head.
- **Contact details in the body of the page.** Some parsers ignore headers and footers, so keep your email and phone in the main text.

## What if you are short?

If you are early in your career and struggle to fill one page, do not stretch with filler. Add the things that genuinely count as evidence: projects, internships, volunteer work with real responsibility, relevant coursework, and anything you built or shipped. A half-page of real evidence is better than a full page of adjectives. Our guide to writing a resume with no direct experience covers this in more detail.

## A quick self-test

Print your resume, or open it at full size, and give yourself ten seconds. Then look away and answer three questions:

1. What job does this person do?
2. What is the most impressive thing they have done?
3. Does that match the job I am applying for?

If you cannot answer all three from the top half of page one, the problem is order, not length. Move your strongest material up before you start deleting.

## Get a second opinion

It is hard to judge your own resume, because you know what every line means. AuraPal's resume roast is free and needs no sign-up for your first try: paste your resume and it scores formatting, bullet impact, keywords and quantified results out of 100, and flags the sections that are weakest. Use it to find what to cut, then decide for yourself what stays.
`,
  },
  {
    slug: "explain-gap-in-resume",
    title: "How to explain a gap in your resume",
    teaser:
      "A gap is not a red flag. An unexplained one can be. How to show it on the page, what to say in a cover letter, and a short answer for the interview.",
    date: "2026-12-09",
    seoTitle: "How to Explain a Gap in Your Resume (With Examples)",
    readingMinutes: 6,
    tool: { label: "Roast my resume", to: "/resume-roast" },
    body: `
Almost everyone has a gap somewhere: a layoff, a caregiving year, an illness, a move, study, a startup that did not work out, or simply a long job search. Recruiters see them constantly. What makes a gap a problem is rarely the gap itself. It is **leaving the reader to guess**, because the guess is usually worse than the truth.

The goal is simple: acknowledge the gap briefly, say what was true, and move the conversation back to what you can do now.

## First, decide whether it is really a gap

Short breaks between jobs are normal and need no explanation at all. A few weeks or a couple of months between roles is just how hiring works. If you list dates as years only, or as month and year, many short gaps disappear on their own, and that is perfectly honest as long as you never change the dates themselves.

A gap is worth addressing when it is long enough that a reader will notice and wonder, or when it is your most recent period and you are currently out of work.

## Show it on the resume, honestly

There are three good ways to handle a gap on the page. Pick the one that fits.

**1. A one-line entry in your experience section.** Give the gap a title and dates like any other entry, with one line of context. This works well for caregiving, health, travel, relocation or study.

> Career break: family caregiving, Mar 2024 to Jan 2025

> Career break: relocation to Germany and language study, 2023

**2. A real entry, if you did real work.** Freelance projects, consulting, a business you ran, serious volunteering or a course with a portfolio at the end are experience. List them as you would a job, with what you did and what came out of it. Do not inflate them; a small freelance project described plainly is more convincing than a grand title.

**3. Nothing on the resume, a line in the cover letter.** For an older gap that sits between two roles, you can leave the resume alone and mention it in one sentence elsewhere if it is likely to come up.

What not to do: stretch the dates of the jobs on either side, invent a company, or call a period of unemployment "consulting" when there were no clients. Employment dates are among the easiest things to check, and a discovered fib costs far more than any gap.

## How much to explain

Less than you think. A reader needs to know three things:

1. **Roughly what happened**, in a few words.
2. **That it is resolved or under control**, if that is relevant.
3. **That you are ready and current now.**

You do not owe anyone medical details, family details or the story of a difficult year. "Health reasons, now fully resolved" or "Caring for a family member" is a complete answer. If someone presses for more than you want to share, it is fine to say that is the extent of it and turn back to the role.

## The cover letter line

If the gap is recent or long, one or two sentences in a cover letter can head off the question before it is asked. Keep it factual, then pivot.

> I took most of 2024 off to care for a family member. I am now back to full time availability, and over the last few months I have refreshed my skills with a course on modern data tooling, which is part of why this role caught my eye.

> After my team was cut in a company-wide layoff last spring, I used the time to finish a project management certificate and run two small freelance projects. I am looking for a permanent role where I can put that to work.

Notice what both do: one clause on the reason, no apology, then something concrete and forward-looking.

## What to say in the interview

If it comes up, treat it like any other question with a short, prepared answer. Aim for three sentences: what happened, what you did or learned, and why you are ready now. Practise it out loud until it sounds calm rather than rehearsed.

**After a layoff:**

> My role was eliminated when the company restructured in March. I took a few weeks to decide what I wanted next, and I have been applying selectively to roles like this one. In the meantime I have kept my skills current with a couple of short projects I am happy to walk you through.

**After caregiving:**

> I stepped away for about a year to look after a parent. That situation is now stable and I am fully available. Coming back, I have been catching up on what changed in the field, and I am keen to get back to work I enjoy.

**After a health break:**

> I took time off for a health matter that is now resolved. I am fully back and ready to commit to a new role, which is why I am applying now.

**After a startup or a failed venture:**

> I spent eighteen months trying to build a product of my own. It did not get the traction we needed, so we wound it down. I learned a lot about talking to customers and shipping quickly, and I want to bring that into a team.

**After a long job search:**

> The search has taken longer than I expected in this market. I have used the time to be more deliberate about the roles I apply for, and this one fits what I do best.

Then stop talking. The most common mistake is over-explaining, which makes a non-issue sound like an issue.

## Make the recent period count

The strongest thing you can do for a gap is to put something current next to it. It does not have to be big:

- A short course or certification relevant to the role, ideally with something you built at the end.
- A small project you can show: a portfolio piece, a spreadsheet model, an analysis, a piece of writing.
- Freelance or volunteer work with a specific outcome.
- Staying active in your field: a meetup, an open-source contribution, a professional group.

These give an interviewer something to ask about other than the gap itself.

## If the gap is long

For gaps of several years, such as raising children or a long illness, it is worth adjusting the format a little. Lead with a short summary that says what you do and what you want next. Put your skills and most relevant experience near the top, even if that experience is older. Consider returnship programmes, which some employers run specifically for people coming back after a long break. And expect that the first role back may be a step sideways; that is common and temporary.

## Check how it reads

Before you send it, read your resume as a stranger would. Is the gap explained in a line, or does it just sit there? Is the most recent thing on the page something you are proud of? AuraPal's resume roast is free and needs no sign-up for your first try: paste your resume and it scores formatting, bullet impact, keywords and quantified results out of 100, and points out the weakest sections. Use it as a second pair of eyes, then decide for yourself what to change.
`,
  },
  {
    slug: "questions-to-ask-at-end-of-interview",
    title: "Questions to ask at the end of an interview",
    teaser:
      "The last five minutes are part of the interview, not the goodbye. 25 questions worth asking, grouped by who you are talking to, and the ones to avoid.",
    date: "2026-12-16",
    seoTitle: "Questions to Ask at the End of an Interview (25 Examples)",
    readingMinutes: 7,
    tool: { label: "Prep my interview", to: "/interview-prep" },
    body: `
Almost every interview ends the same way: "Do you have any questions for us?" Many candidates treat it as a formality, ask about next steps, and leave. That wastes the only part of the interview you control.

The last five minutes do two jobs. They show the interviewer how you think about the work, and they give you information you cannot get from a job ad. A good question does both at once.

## Why "no questions" hurts you

Saying you have no questions rarely sinks a strong interview on its own. But it leaves a small, avoidable impression: that you have not thought hard about the role, or that you would take any job offered. Interviewers compare candidates, and the one who asked a sharp question about the team's priorities is easier to remember.

There is a second reason. You are deciding too. A team with no clear goals, a manager who cannot describe what success looks like, or a role that has turned over three times in two years are all things you would rather learn now than in month two.

## How to pick your questions

Prepare five or six, and expect to use two or three. Some will be answered during the conversation, and asking one that was already covered suggests you were not listening.

Three rules make the difference:

- **Ask open questions.** "What does a good first quarter look like?" gets an answer. "Is there a lot of collaboration?" gets "yes".
- **Match the question to the person.** A recruiter, a future manager, a peer and a senior leader each know different things. Ask each what only they can answer.
- **Listen to the answer and follow up.** One follow-up on something they said is worth more than three prepared questions read off a list.

## Questions about the role

These show you are already thinking about doing the job.

1. What would you want me to have achieved in the first 90 days?
2. What does a great performance in this role look like a year from now?
3. What is the most important problem this hire needs to solve?
4. Which parts of the job are hardest to do well?
5. How is success measured for this role, and who decides?
6. Why is this position open?

The last one is worth asking plainly. A new role means growth; a replacement is normal too, but the answer often tells you a lot about what went wrong before.

## Questions about the team

These are best for your future manager or a peer.

7. How is the team structured, and who would I work with most closely?
8. How does the team decide what to work on next?
9. What does a typical week look like for someone in this role?
10. How do people on the team give each other feedback?
11. What is something the team is proud of from the last six months?
12. What would you change about how the team works, if you could?

Question 12 is a good test. A manager who can name a real, specific improvement is usually honest and self-aware. One who says "nothing, it's great" has either not thought about it or is not telling you.

## Questions for the hiring manager

Your manager shapes your day-to-day more than any other person at the company.

13. How would you describe your management style?
14. How do you like to communicate: regular one-to-ones, written updates, ad hoc?
15. What have people who did well on your team gone on to do?
16. What is the biggest challenge your team faces this year?
17. How do you support people who want to grow into a bigger role?

## Questions for senior leaders

With a director, VP or founder, ask about direction, not day-to-day details.

18. What are the company's priorities for the next year, and how does this team fit in?
19. What would make you say this year was a success?
20. What is the biggest risk to the plan right now?
21. How has the company changed in the last couple of years?

## Questions about culture and how work gets done

Culture is easier to see in specifics than in adjectives. Ask for examples.

22. Can you tell me about a recent disagreement on the team and how it was resolved?
23. How are decisions made when people disagree?
24. What kind of person tends to struggle here?

## The closing question

25. Is there anything about my background that makes you hesitate, that I could clear up now?

This one feels uncomfortable, which is why it works. It gives you a chance to answer a doubt while you are still in the room, rather than finding out from a rejection email. Ask it calmly, take the answer without arguing, and respond briefly with a specific example. If they say "no, nothing", you have lost nothing.

Then ask about next steps and the timeline. That one is practical, not a substitute for the others.

## Questions to avoid

Some questions are fine later in the process but cost you in an early round:

- **Anything you could have read on the website.** "What does the company do?" signals no preparation.
- **Salary, leave and benefits in a first interview with a manager**, unless they raise it. These belong with the recruiter or at the offer stage.
- **"How soon can I be promoted?"** Ask about growth instead (question 17), which gets the same information without sounding like you want to leave the role before starting it.
- **Yes or no questions** that end the conversation.
- **Questions that ask for reassurance**, such as "Did I do well?" Ask question 25 instead; it is the useful version.

## Adapt the list to the interview type

In a **screening call with a recruiter**, focus on the process, the team, why the role is open, and the salary range if it has not been shared. In a **technical or case interview**, a question about how the team approaches a problem like the one you just worked on often turns into the best conversation of the day. In a **final round**, focus on priorities, the manager relationship and anything still uncertain.

## Write your list before the day

Write your questions down and bring them. Looking at a notebook is fine; it shows preparation. Put the two you care about most at the top, in case time runs short.

The rest of the interview needs the same preparation. AuraPal's interview prep tool is free: enter the role, the company if you like, the interview type and a short summary of your background, and it returns five likely questions with why each is asked, a framework for answering, a short example answer and common mistakes. Use it to rehearse the main part of the interview, then finish with questions of your own.
`,
  },
];

/** The <title> for a post page, kept within 60 characters where possible. */
export const postPageTitle = (p: Pick<Post, "title" | "seoTitle">) => {
  if (p.seoTitle) return p.seoTitle;
  const full = `${p.title} — AuraPal`;
  return full.length <= 60 ? full : p.title;
};

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
