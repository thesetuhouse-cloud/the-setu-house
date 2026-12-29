import { CloseSection, InteriorHero, Label, Process } from "@/components/site/shared";
import { bookHref, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/case-studies", "How We Work — Approach",
  "How The Setu House approaches personal branding and client acquisition: step-by-step processes from discovery to optimisation.");

export default function Approach() {
  return <>
    <InteriorHero label="How we work"
      title={<>Research first. <em>Clear execution.</em></>}
      intro="Strategy comes before posting or prospecting. No fixed packages—the scope follows your goals, and you see what was done, what happened and what changes next."
      action="Discuss your requirements" href={bookHref} image="research"
      alt="Strategist planning market research and positioning notes at a sunlit desk"/>

    <Process group="personal-branding-steps" label="Personal branding" title={<>Five steps to a <em>visible voice.</em></>}
      sections={[
        ["Discovery", "We start by understanding your background, views, audience and goals."],
        ["Positioning", "We define what you stand for and how your expertise should be framed."],
        ["Strategy", "We map out themes, formats and priorities before writing begins."],
        ["Content and execution", "We handle creation and publishing with your input and approval."],
        ["Review and refinement", "We review what resonated and refine the direction over time."],
      ]}/>

    <section className="soft">
      <Process group="client-acquisition-steps" label="Client acquisition" title={<>Seven steps to <em>relevant customers.</em></>}
        sections={[
          ["Business understanding", "We align on your offer, sales process and goals."],
          ["Ideal customer profile", "We agree who you want to reach, and why, before any outreach begins."],
          ["Market research", "We examine the market and how potential buyers make decisions."],
          ["Opportunity identification", "We look for buying intent and prospects that genuinely fit."],
          ["Outreach", "We run LinkedIn and email outreach tailored to the right people."],
          ["Qualification and follow-up", "We qualify responses and keep relevant conversations moving."],
          ["Optimisation", "We report what was done, what happened and what changes next."],
        ]}/>
    </section>

    <CloseSection title={<>Tell us what you <em>want to build.</em></>} action="Discuss your requirements"
      text="Share your goal and where you are stuck. We’ll discuss whether we’re the right fit and what an engagement could look like."/>
  </>;
}
