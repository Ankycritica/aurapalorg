/**
 * Prerender static HTML for every public route.
 *
 * The app is a client-rendered SPA, so useSeo() only sets <title>, meta and
 * JSON-LD after JavaScript executes. Google will usually render eventually, but
 * social crawlers (LinkedIn, X, Slack, WhatsApp, Facebook) never run JS — they
 * read the raw HTML. Without this every shared link unfurled with the homepage's
 * title and description, whatever page was actually shared.
 *
 * This copies dist/index.html per route and rewrites the head with that route's
 * real metadata, plus a <noscript> block containing the page's core copy so
 * there is indexable text even with JS disabled. React still hydrates over it.
 *
 * Runs automatically after `vite build`.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");
const SITE = "https://www.aurapal.org";

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AuraPal",
  url: SITE,
  logo: `${SITE}/logo.png`,
  description: "Free AI career tools: resume builder, resume roast, LinkedIn roaster, salary benchmarking, interview prep and job search.",
};

const softwareApp = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "AuraPal",
  url: SITE,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: [
    "AI Resume Builder", "Resume Roast", "LinkedIn Roaster", "Cover Letter Generator",
    "Interview Prep", "Salary Benchmarking", "Startup Validator", "Job Finder",
    "SEO Article Generator", "Business Plan Generator",
  ],
};

const faq = (items) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(([q, a]) => ({
    "@type": "Question", name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

/** Public routes only. Anything behind auth must never be listed. */
const routes = [
  {
    path: "/",
    title: "AuraPal — Free AI Career Engine for Resumes & Jobs",
    description:
      "Ten free AI career tools: resume builder with ATS scoring, resume roast, LinkedIn roaster, cover letters, interview prep, salary check and job search.",
    keywords: "free ai resume builder, resume roast, ai resume checker, linkedin headline generator, salary benchmark tool, ai cover letter generator, interview prep ai, ats resume checker free",
    h1: "Your AI career engine.",
    copy: "AuraPal gives you ten free AI career tools: an ATS-aware resume builder, resume and LinkedIn roasts scored out of 100, a cover letter generator, interview preparation, salary benchmarking against live job listings, a startup idea validator, a job finder across eight boards, an SEO article writer and a business plan generator. Everything is free, with no credit card and no paid tier.",
    jsonLd: [org, softwareApp, faq([
      ["Is AuraPal free?", "Yes. Every tool is free with no credit card and no paid plan."],
      ["What AI powers AuraPal?", "Google Gemini, wrapped in purpose-built prompts and scoring rubrics for each tool."],
      ["Does AuraPal check my resume against ATS?", "Yes. The resume builder and resume roast score formatting, keyword coverage and quantified achievements."],
      ["Where do the salary numbers come from?", "Live advertised salary ranges from job listings, with the sample size shown. When real data is unavailable for a role the tool says so rather than guessing."],
    ])],
  },
  {
    path: "/resume-roast",
    title: "Roast My Resume Free — No Sign-Up | AuraPal",
    description: "Paste your resume and get a free AI roast scored out of 100: formatting, bullet impact, ATS keywords and quantified results, with fixes. No sign-up needed.",
    keywords: "roast my resume, resume roast free, free resume review no sign up, ai resume critique, resume score",
    h1: "Resume Roast",
    copy: "Paste your resume and get an honest AI roast scored out of 100 across formatting, bullet impact, ATS keywords and quantified achievements, with a specific fix for each weak section. Your first roast needs no account; sign in with Google to save results and keep going.",
    jsonLd: [org],
  },
  {
    path: "/ai-resume-roast",
    title: "AI Resume Roast — Get Your Resume Scored Out of 100 | Free",
    description:
      "Paste your resume for a brutally honest AI critique scored out of 100 across formatting, bullet impact, ATS keywords and quantified results. Free.",
    keywords: "ai resume roast, resume roast free, roast my resume, ai resume critique, resume score checker, free resume review ai",
    h1: "AI Resume Roast",
    copy: "Paste your resume and get an honest critique scored out of 100. AuraPal's resume roast grades formatting and readability, the impact of your bullet points, ATS keyword coverage, and whether your achievements are quantified — then rewrites the weak sections. Free, instant, no credit card.",
    jsonLd: [org],
  },
  {
    path: "/ai-resume-roast-free",
    title: "Free AI Resume Checker — Instant Score and Rewrite",
    description:
      "Free AI resume checker. Get an instant score, see exactly which bullet points are weak, and get them rewritten in achievement-first format. No card, no trial.",
    keywords: "free ai resume checker, free resume scanner, ats resume checker free, resume grader free, ai resume feedback",
    h1: "Free AI Resume Checker",
    copy: "Check your resume free with AI. Get an instant score, a breakdown of what is weak and why, and rewritten bullet points in achievement-first format. Works with pasted text or an uploaded PDF or Word file.",
    jsonLd: [org],
  },
  {
    path: "/salary-checker-free",
    title: "Am I Underpaid? Free AI Salary Checker with Real Market Data",
    description:
      "Find out if you're underpaid. Compare your pay to live advertised ranges for your role and location (P25–P90, with sample size), plus a negotiation script.",
    keywords: "am i underpaid, free salary checker, salary benchmark tool, market rate salary calculator, salary comparison by role and location, how much should i be paid",
    h1: "Am I Underpaid?",
    copy: "Compare your salary against the real market. AuraPal pulls live advertised salary ranges for your role and location and shows you the 25th, 50th, 75th and 90th percentiles with the sample size, where you sit in that spread, and a negotiation script to close the gap. Free.",
    jsonLd: [org],
  },
  {
    path: "/startup-idea-validator",
    title: "Free AI Startup Idea Validator — Score Your Idea 0–100",
    description:
      "Validate your startup idea with AI before you quit your job. Get a score out of 100, red flags, market analysis and a go-to-market plan. Free.",
    keywords: "startup idea validator, validate startup idea ai, startup idea score, business idea validation tool free, is my startup idea good",
    h1: "Startup Idea Validator",
    copy: "Describe your startup idea and get it scored out of 100 across market size, differentiation, feasibility and timing — with the red flags spelled out and a practical go-to-market plan. Free, and honest enough to tell you when an idea is weak.",
    jsonLd: [org],
  },
  {
    path: "/ats-resume-checker",
    title: "Free ATS Resume Checker — See What the Parser Sees | AuraPal",
    description: "Free ATS resume checker. Find formatting that breaks parsers, missing keywords from the job description, and weak bullets — then fix them. No credit card.",
    keywords: "ats resume checker, free ats resume checker, ats score, resume ats test, ats friendly resume checker, resume keyword scanner",
    h1: "Free ATS resume checker",
    copy: "Applicant tracking systems parse your resume into fields before a human sees it. AuraPal checks whether yours parses cleanly, matches the job description's keywords, and has bullets with measurable results — then rewrites the weak ones. Upload a PDF or Word file or paste text. Free, no credit card.",
    jsonLd: [org, faq([
      ["What is an ATS score?", "There is no universal ATS score. AuraPal estimates how cleanly your resume parses and how well it matches the job description, and explains each deduction."],
      ["Do ATS systems reject resumes automatically?", "Mostly no. They store and rank applications; recruiters filter by keywords and knockout questions. A resume that parses badly or misses key terms simply never surfaces."],
      ["Are PDFs ATS-friendly?", "Text-based PDFs parse well in modern systems. Scanned PDFs and image-heavy designs do not."],
    ])],
  },
  {
    path: "/resume-summary-generator",
    title: "Free Resume Summary Generator — Tailored to the Job",
    description: "Free AI resume summary generator. Enter your target role and background and get a specific 3–4 sentence summary, as part of a full ATS-friendly resume.",
    keywords: "resume summary generator, ai resume summary generator, professional summary generator, resume summary examples, free resume summary writer",
    h1: "Free resume summary generator",
    copy: "Tell AuraPal the role you want and paste your experience. The resume builder writes a three to four sentence summary tailored to that role, leading with your domain and strongest evidence, as the top of a complete, editable resume. Free, no credit card.",
    jsonLd: [org, faq([
      ["Is the resume summary generator free?", "Yes. Every AuraPal tool is free, with no credit card and no paid plan."],
      ["How long should a resume summary be?", "Three to four sentences, or about 50 to 80 words: what you do, your specialism, one piece of real evidence and the role you want next."],
    ])],
  },
  {
    path: "/linkedin-headline-generator",
    title: "Free LinkedIn Headline Generator — AI Rewrite | AuraPal",
    description: "Free AI LinkedIn headline generator. Paste your profile and get your headline rated, a short critique and a rewrite built around your target role.",
    keywords: "linkedin headline generator, ai linkedin headline generator, linkedin headline examples, linkedin headline ideas, free linkedin headline writer",
    h1: "Free LinkedIn headline generator",
    copy: "Paste your current LinkedIn headline, About section and experience. AuraPal rates your headline, explains what is holding it back and writes a rewrite based on your actual experience, alongside a review of the rest of your profile. You never connect your LinkedIn account. Free, no credit card.",
    jsonLd: [org, faq([
      ["Is the LinkedIn headline generator free?", "Yes. Every AuraPal tool is free, with no credit card and no paid plan."],
      ["Do I need to connect my LinkedIn account?", "No. You paste the text. AuraPal never logs into or posts to LinkedIn."],
    ])],
  },
  {
    path: "/free-cover-letter-generator",
    title: "Free AI Cover Letter Generator — Tailored to Each Job",
    description: "Free AI cover letter generator. Paste the job description and your background and get a specific, non-generic cover letter in under a minute. No credit card.",
    keywords: "free cover letter generator, ai cover letter generator, cover letter writer free, cover letter for job application, tailored cover letter ai",
    h1: "Free AI cover letter generator",
    copy: "Paste the job description and a few lines about yourself. AuraPal identifies the two or three things the employer cares about most and writes a short cover letter under 300 words that answers them with your real achievements. Three tones, editable, free.",
    jsonLd: [org, faq([
      ["Is the cover letter generator free?", "Yes. Every AuraPal tool is free, with no credit card and no paid plan."],
      ["Will it sound like AI wrote it?", "It avoids stock phrases and uses the specific achievements you provide. Concrete input gives a less generic letter."],
    ])],
  },
  {
    path: "/linkedin-profile-review",
    title: "Free LinkedIn Profile Review — AI Score Out of 100 | AuraPal",
    description: "Get a free AI LinkedIn profile review. Your headline, About section and experience scored out of 100 with specific rewrites recruiters respond to.",
    keywords: "linkedin profile review, free linkedin profile review, linkedin profile checker, linkedin headline generator, linkedin about section examples, linkedin profile optimization ai",
    h1: "Free LinkedIn profile review",
    copy: "Paste your LinkedIn headline, About section and recent roles. AuraPal scores the profile out of 100, rewrites your headline for recruiter search, restructures your About section around results, and lists keyword gaps for the roles you want. You never connect your LinkedIn account. Free.",
    jsonLd: [org, faq([
      ["Do I need to connect my LinkedIn account?", "No. You paste the text. AuraPal never logs into or posts to LinkedIn."],
      ["What makes a good LinkedIn headline?", "Your target title, two or three skills recruiters search for, and one line of proof."],
    ])],
  },
  {
    path: "/ai-interview-questions",
    title: "AI Interview Questions Generator — Free Practice",
    description: "Generate the interview questions you're likely to get for a specific role and company, with STAR answer frameworks built from your own experience. Free.",
    keywords: "ai interview questions generator, interview prep ai free, mock interview questions, behavioral interview questions, star method answers, interview practice tool",
    h1: "AI interview questions generator",
    copy: "Give AuraPal the role, company and job description. It predicts the behavioral, technical and role-specific questions you are likely to be asked, and helps you build STAR answers from your own experience, including the follow-up questions interviewers use when an answer is vague. Free.",
    jsonLd: [org, faq([
      ["What is the STAR method?", "Situation, Task, Action, Result — a structure that keeps behavioral answers specific. Spend most of the time on Action and Result."],
      ["How many stories should I prepare?", "Six to eight strong stories cover most behavioral interviews, because one story can answer several questions."],
    ])],
  },
  {
    path: "/about",
    title: "About AuraPal — Free AI Career Tools",
    description: "AuraPal is a free set of AI career tools built to help people write better resumes, benchmark their pay and prepare for interviews.",
    keywords: "about aurapal, ai career tools, free career platform",
    h1: "About AuraPal",
    copy: "AuraPal is a free AI career engine built by one person. Ten tools, no paid tier, no credit card. It exists because most career advice stops at 'quantify your impact' without saying which bullet or how.",
    jsonLd: [org],
  },
  {
    path: "/features",
    title: "All Ten AI Career Tools — AuraPal Features",
    description: "Resume builder, resume roast, LinkedIn roaster, cover letters, interview prep, salary check, startup validator, job finder, SEO writer, business plans. Free.",
    keywords: "ai career tools list, resume builder features, linkedin optimizer, ai interview preparation, ai job search tools",
    h1: "Ten AI Career Tools",
    copy: "Every AuraPal tool in one place: AI resume builder with ATS scoring and three templates, resume roast, LinkedIn roaster, cover letter generator, interview preparation, salary benchmarking, startup idea validator, job finder across eight job boards, SEO article generator and business plan generator.",
    jsonLd: [org, softwareApp],
  },
  {
    path: "/blog",
    title: "AuraPal Blog — Career Guides, Resume and Salary Research",
    description: "Practical guides on how applicant tracking systems really work, what makes a LinkedIn headline effective, and how to benchmark and negotiate your salary.",
    keywords: "ats resume guide, linkedin headline tips, salary negotiation guide, career advice blog",
    h1: "Career guides that say something.",
    copy: "Long-form guides on applicant tracking systems, LinkedIn headlines and salary benchmarking — written to be useful on their own rather than to sell you a product.",
    jsonLd: [org],
  },
];

// Blog posts are prerendered from the same source the app renders.
const postsSrc = readFileSync(join(__dirname, "..", "src", "content", "posts.ts"), "utf8");
for (const m of postsSrc.matchAll(/slug:\s*"([^"]+)",\s*\n\s*title:\s*\n?\s*"([^"]+)",\s*\n\s*teaser:\s*\n?\s*"([^"]+)",\s*\n\s*date:\s*"([^"]+)"/g)) {
  const [, slug, title, teaser, date] = m;
  // Optional seoTitle sits after date, before the next post starts.
  const rest = postsSrc.slice(m.index + m[0].length);
  const own = rest.slice(0, rest.search(/\n\s*slug:|$/));
  const seo = own.match(/^\s*,?\s*seoTitle:\s*"([^"]+)"/m);
  const body = (own.match(/body:\s*`([\s\S]*?)`,/) || [])[1] || "";
  const tool = own.match(/tool:\s*\{\s*label:\s*"([^"]+)",\s*to:\s*"([^"]+)"/);
  const full = `${title} — AuraPal`;
  routes.push({
    lastmod: date,
    path: `/blog/${slug}`,
    title: seo ? seo[1] : full.length <= 60 ? full : title,
    description: teaser,
    keywords: "career advice, resume tips, job search guide",
    h1: title,
    copy: teaser,
    article: { body, date, tool: tool ? { label: tool[1], to: tool[2] } : null },
    jsonLd: [org, {
      "@context": "https://schema.org", "@type": "BlogPosting",
      headline: title, description: teaser, datePublished: date, dateModified: date,
      image: `${SITE}/og/${`blog/${slug}`.replace(/\//g, "-")}.png`,
      author: { "@type": "Organization", name: "AuraPal" },
      publisher: { "@type": "Organization", name: "AuraPal", url: SITE },
      mainEntityOfPage: `${SITE}/blog/${slug}`,
    }],
  });
}

// BreadcrumbList on every page except home: Home > [Blog >] page.
for (const r of routes) {
  if (r.path === "/") continue;
  const trail = [{ name: "Home", url: `${SITE}/` }];
  if (r.path.startsWith("/blog/")) trail.push({ name: "Blog", url: `${SITE}/blog` });
  trail.push({ name: r.path === "/blog" ? "Blog" : r.h1, url: `${SITE}${r.path}` });
  r.jsonLd = [...r.jsonLd, {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: t.url })),
  }];
}

/** Keep in sync with ogName() in generate-og-images.mjs. */
const ogName = (path) => (path === "/" ? "home" : path.replace(/^\//, "").replace(/\//g, "-"));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Same markdown subset as renderBody() in src/pages/BlogPost.tsx. */
const mdInline = (t) => esc(t)
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g, "<em>$1</em>");
function mdToHtml(body) {
  const out = []; let list = []; let ordered = false; let quote = [];
  const flushList = () => { if (!list.length) return; const t = ordered ? "ol" : "ul"; out.push(`<${t}>${list.map((l) => `<li>${mdInline(l)}</li>`).join("")}</${t}>`); list = []; };
  const flushQuote = () => { if (!quote.length) return; out.push(`<blockquote>${quote.join("\n").split(/\n\s*\n/).map((p) => `<p>${p.split("\n").map(mdInline).join("<br>")}</p>`).join("")}</blockquote>`); quote = []; };
  for (const raw of body.trim().split("\n")) {
    const line = raw.trimEnd();
    if (line === ">" || line.startsWith("> ")) { flushList(); quote.push(line === ">" ? "" : line.slice(2)); continue; }
    flushQuote();
    if (!line.trim()) { flushList(); continue; }
    if (line.startsWith("## ")) { flushList(); out.push(`<h2>${mdInline(line.slice(3))}</h2>`); continue; }
    if (line.startsWith("### ")) { flushList(); out.push(`<h3>${mdInline(line.slice(4))}</h3>`); continue; }
    const num = line.match(/^(\d+)\.\s+(.*)$/);
    if (num) { if (!ordered) flushList(); ordered = true; list.push(num[2]); continue; }
    if (line.startsWith("- ")) { if (ordered) flushList(); ordered = false; list.push(line.slice(2)); continue; }
    flushList(); out.push(`<p>${mdInline(line)}</p>`);
  }
  flushQuote(); flushList();
  return out.join("");
}

const template = readFileSync(join(DIST, "index.html"), "utf8");
let written = 0;

for (const r of routes) {
  const url = `${SITE}${r.path}`;
  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`);
  html = html.replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(r.description)}"/>`);
  html = html.replace(/<meta name="keywords"[^>]*>/, `<meta name="keywords" content="${esc(r.keywords)}"/>`);
  html = html.replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(r.title)}"/>`);
  html = html.replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(r.description)}"/>`);
  html = html.replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}"/>`);
  html = html.replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(r.title)}"/>`);
  html = html.replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(r.description)}"/>`);
  html = html.replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}"/>`
    + `\n    <link rel="alternate" type="application/rss+xml" title="AuraPal Blog" href="${SITE}/rss.xml"/>`);

  // Per-page social card when one has been generated (scripts/generate-og-images.mjs);
  // otherwise keep the site-wide /og-image.png from index.html.
  const og = `og/${ogName(r.path)}.png`;
  if (existsSync(join(DIST, og))) {
    html = html.replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${SITE}/${og}"/>`);
    html = html.replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${SITE}/${og}"/>`);
  }

  // Replace the static index.html JSON-LD with this route's graph.
  html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    r.jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join(""));

  // Indexable copy for crawlers that do not execute JavaScript. React replaces
  // #root on hydration, so a human never sees this.
  // Blog posts carry the full article so non-JS crawlers (Bing, AI search) see the real content.
  const a = r.article;
  const articleHtml = a
    ? `<article style="line-height:1.7;color:rgba(255,255,255,.75)">${mdToHtml(a.body)}</article>`
      + (a.tool ? `<p style="margin-top:2rem"><a href="${a.tool.to}" style="color:#fff">${esc(a.tool.label)} — free</a></p>` : "")
      + `<p><a href="/blog" style="color:#fff">All career guides</a></p>`
    : "";
  if (a) {
    html = html.replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="article" />`
      + `<meta property="article:published_time" content="${a.date}" />`);
  }
  const fallback = `<div id="root"><main style="max-width:44rem;margin:0 auto;padding:3rem 1.25rem;font-family:system-ui,sans-serif;background:#050505;color:#fff;min-height:100vh"><h1 style="font-size:2rem;line-height:1.15;margin:0 0 1rem">${esc(r.h1)}</h1><p style="line-height:1.7;color:rgba(255,255,255,.65)">${esc(r.copy)}</p>${articleHtml || `<p style="margin-top:2rem"><a href="/auth" style="color:#fff">Open AuraPal — free, no credit card</a></p>`}</main></div>`;
  html = html.replace(/<div id="root">[\s\S]*?<\/div>(?=\s*(?:<script|<\/body>))/, fallback);

  const outDir = r.path === "/" ? DIST : join(DIST, r.path);
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "index.html"), html);
  written++;
}

// 404.html: Vercel serves it with a real 404 status for any path that is neither
// a file nor an SPA rewrite in vercel.json (no more soft 404s). The SPA boots and
// shows its NotFound page; noindex and no canonical keep it out of search.
{
  let nf = template;
  nf = nf.replace(/<title>[\s\S]*?<\/title>/, "<title>Page not found — AuraPal</title>");
  nf = nf.replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');
  nf = nf.replace(/<meta name="googlebot"[^>]*>\s*/, "");
  nf = nf.replace(/<link rel="canonical"[^>]*>\s*/, "");
  writeFileSync(join(DIST, "404.html"), nf);
}

// Sitemap generated from the same route list, so a new page can never be
// prerendered but missing from the sitemap (or the reverse).
const today = new Date().toISOString().slice(0, 10);
const prio = (p) => (p === "/" ? "1.0" : p.startsWith("/blog/") ? "0.7" : p === "/about" ? "0.5" : "0.8");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url><loc>${SITE}${r.path === "/" ? "/" : r.path}</loc><lastmod>${r.lastmod || today}</lastmod><priority>${prio(r.path)}</priority></url>`).join("\n")}
  <url><loc>${SITE}/privacy</loc><lastmod>${today}</lastmod><priority>0.2</priority></url>
  <url><loc>${SITE}/terms</loc><lastmod>${today}</lastmod><priority>0.2</priority></url>
</urlset>
`;
writeFileSync(join(DIST, "sitemap.xml"), sitemap);

// RSS feed of blog posts, newest first, from the same route list.
const rfc822 = (d) => new Date(`${d}T12:00:00Z`).toUTCString();
const feedPosts = routes.filter((r) => r.article).sort((a, b) => b.article.date.localeCompare(a.article.date));
const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>AuraPal Blog</title>
  <link>${SITE}/blog</link>
  <description>Practical career guides: resumes, cover letters, interviews and salary negotiation.</description>
  <language>en</language>
  <atom:link href="${SITE}/rss.xml" rel="self" type="application/rss+xml"/>
  <lastBuildDate>${feedPosts.length ? rfc822(feedPosts[0].article.date) : new Date().toUTCString()}</lastBuildDate>
${feedPosts.map((r) => `  <item>
    <title>${esc(r.h1)}</title>
    <link>${SITE}${r.path}</link>
    <guid isPermaLink="true">${SITE}${r.path}</guid>
    <pubDate>${rfc822(r.article.date)}</pubDate>
    <description>${esc(r.description)}</description>
  </item>`).join("\n")}
</channel>
</rss>
`;
writeFileSync(join(DIST, "rss.xml"), rss);

console.log(`prerendered ${written} routes, sitemap ${routes.length + 2} urls, rss ${feedPosts.length} posts`);
