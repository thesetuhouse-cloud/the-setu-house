import { Target, UserRound } from "lucide-react";
import { CloseSection, InteriorHero, Label, Process } from "@/components/site/shared";
import { consult, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/services", "Services — Personal Branding & Client Acquisition",
  "Two ways The Setu House helps: done-for-you personal branding and public presence, and client acquisition and business growth.");

const coreServices = [
  {
    id: "personal-branding",
    icon: UserRound,
    title: "Personal branding and public presence",
    lead: "For founders, CEOs, directors, business owners and experts who have the experience but not the time to show it.",
    points: [
      "Brand strategy and positioning",
      "LinkedIn profile optimisation",
      "Thought leadership and content",
      "Founder and executive visibility",
      "Reputation and social presence management",
    ],
    interest: "personal-branding" as const,
    cta: "Discuss personal branding",
  },
  {
    id: "client-acquisition",
    icon: Target,
    title: "Client acquisition and business growth",
    lead: "For B2B and B2C businesses that want the right customers, not a longer contact list.",
    points: [
      "Ideal customer and market research",
      "Prospect research and qualification",
      "Buying-intent identification",
      "LinkedIn and email outreach",
      "Acquisition funnel development",
      "SMMA (Social Media Management as a Service)",
    ],
    interest: "client-acquisition" as const,
    cta: "Discuss client acquisition",
  },
];

export default function Services() {
  return <>
    <InteriorHero label="Two ways we help"
      title={<>Personal branding &amp; <em>client acquisition.</em></>}
      intro="Start with either one. When you use both, your public presence gives prospects a reason to trust the message that reaches them."
      action="Discuss your requirements" href={consult("both")} image="personal-branding"
      alt="Founder at a laptop surrounded by connected personal branding, LinkedIn presence, video, and growth insights"/>

    <section className="wrap section-pad" data-reveal="">
      <Label>Core services</Label>
      <h2>What we build <em>for you.</em></h2>
      <div className="proof-grid">
        {coreServices.map(({id, icon: Icon, title, lead, points, interest, cta}) => (
          <article className="service-detail-card" id={id} key={id}>
            <Icon className="pillar-icon" aria-hidden="true"/>
            <h3>{title}</h3>
            <p className="service-lead">{lead}</p>
            <ul className="check-list">
              {points.map(point => <li key={point}>{point}</li>)}
            </ul>
            <a className="text-link" href={consult(interest)}>{cta}</a>
          </article>
        ))}
      </div>
    </section>

    <Process group="faq-services" label="Questions" title={<>Before we <em>get started.</em></>} ordered={false}
      sections={[
        ["Do I have to create my own content?", "No. We handle creation. We need your input and approval so it stays accurate and sounds like you."],
        ["Do you guarantee results?", "We don’t promise a number of followers, leads or sales. We agree on goals and measures at the start and report against them."],
        ["Do you work with both B2B and B2C businesses?", "Yes. The research and channels differ, so each plan is built separately."],
        ["What does it cost?", "Each engagement is scoped to your requirements, so we quote after an initial conversation."],
      ]}/>

    <CloseSection title={<>Tell us what you <em>want to build.</em></>} action="Discuss your requirements"
      text="Share your goal and where you are stuck. We’ll discuss whether we’re the right fit and what an engagement could look like."/>
  </>;
}
