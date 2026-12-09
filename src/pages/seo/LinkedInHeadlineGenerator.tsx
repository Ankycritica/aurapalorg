import { SeoLandingLayout } from "./SeoLandingLayout";

export default function LinkedInHeadlineGenerator() {
  return (
    <SeoLandingLayout
      metaTitle="Free LinkedIn Headline Generator — AI Rewrite | AuraPal"
      metaDescription="Free AI LinkedIn headline generator. Paste your profile and get your headline rated, a short critique and a rewrite built around your target role."
      keywords="linkedin headline generator, ai linkedin headline generator, linkedin headline examples, linkedin headline ideas, free linkedin headline writer"
      badge="Free LinkedIn Headline Generator"
      h1="A LinkedIn headline that says what you do"
      subhead="Paste your current headline, About section and experience. AuraPal's LinkedIn roaster rates your headline, explains what is holding it back, and writes a rewrite based on your actual experience, alongside a review of the rest of your profile."
      ctaTo="/linkedin-roaster"
      ctaLabel="Rewrite my headline free"
      benefits={[
        "A rewrite grounded in your own experience, not a generic template",
        "Rated critical, needs work or good, with a plain-English critique",
        "Flags buzzword stacks like 'Leader | Innovator | Passionate'",
        "Reviews your About section and experience at the same time",
        "You paste text: no LinkedIn login, nothing posted for you",
        "Free, no credit card, no paid tier",
      ]}
      exampleTitle="What a headline rewrite looks like (illustrative example)"
      exampleOutput={`Before: Marketing Manager | Growth Hacker | Coffee Lover

After: B2B SaaS marketing manager | Paid search and lifecycle email | Building pipeline for developer tools`}
      faq={[
        { q: "Is the LinkedIn headline generator free?", a: "Yes. Every AuraPal tool is free, with no credit card and no paid plan. Sign in with Google to use the LinkedIn roaster." },
        { q: "Do I need to connect my LinkedIn account?", a: "No. You paste your headline, About section and experience as text. AuraPal never logs into or posts to LinkedIn." },
        { q: "Why does it ask for more than my headline?", a: "A good headline reflects what you actually do. Reading your About section and experience lets the rewrite use your real role, skills and focus instead of guessing." },
        { q: "What makes a good LinkedIn headline?", a: "The title you want to be found for, two or three skills or areas recruiters search for, and, if you have room, a short line about the kind of work or outcome you focus on." },
      ]}
    />
  );
}
