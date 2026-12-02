import { SeoLandingLayout } from "./SeoLandingLayout";

export default function ResumeSummaryGenerator() {
  return (
    <SeoLandingLayout
      metaTitle="Free Resume Summary Generator — Tailored to the Job"
      metaDescription="Free AI resume summary generator. Enter your target role and background and get a specific 3–4 sentence summary, as part of a full ATS-friendly resume."
      keywords="resume summary generator, ai resume summary generator, professional summary generator, resume summary examples, free resume summary writer"
      badge="Free Resume Summary Generator"
      h1="A resume summary that says what you actually do"
      subhead="Tell AuraPal the role you want and paste your experience. The resume builder writes a short summary tailored to that role, leading with your domain and strongest evidence, as the top of a complete resume you can edit."
      ctaTo="/resume-builder"
      ctaLabel="Write my resume summary free"
      benefits={[
        "Tailored to the job title you are targeting, not a generic template",
        "Three to four sentences: what you do, for whom, and your best evidence",
        "Avoids filler like 'passionate' and 'results-driven'",
        "Comes with the full resume: experience bullets, skills and education",
        "Edit the result directly or regenerate it",
        "Free, no credit card, no paid tier",
      ]}
      exampleTitle="What a summary looks like (illustrative example)"
      exampleOutput={`Backend engineer with six years building payment and billing systems for B2B SaaS companies. Led the migration of a monolithic invoicing service to event-driven microservices, and own the reliability on-call for checkout. Strongest in Go, PostgreSQL and Kafka, and comfortable translating finance requirements into system design. Looking to bring that payments depth to a platform team.`}
      faq={[
        { q: "Is the resume summary generator free?", a: "Yes. Every AuraPal tool is free, with no credit card and no paid plan. Sign in with Google to use the resume builder." },
        { q: "Does it only write the summary?", a: "The summary is generated as part of a full resume, so it stays consistent with your experience and skills sections. You can copy just the summary if that is all you need." },
        { q: "How long should a resume summary be?", a: "Three to four sentences, or about 50 to 80 words. Say what you do, the area you specialise in, one piece of real evidence, and the role you want next." },
        { q: "Should I trust the numbers it writes?", a: "Check every figure before you send your resume. Keep only numbers that are true and that you can explain in an interview; replace or delete anything else." },
      ]}
    />
  );
}
