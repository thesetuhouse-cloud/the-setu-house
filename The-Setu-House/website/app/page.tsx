import { Calendar, UserRound, Target, ArrowRight } from "lucide-react";
import { BridgeExperience } from "@/components/site/bridge-experience";
import { CloseSection, Label, Principles, Process } from "@/components/site/shared";
import { bookHref, isExternalBooking, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/", "The Setu House",
  "Done-for-you personal branding and client acquisition for founders, executives and growing businesses.");

const services = [
  {
    icon: UserRound,
    src: "/images/personal-branding.jpg",
    srcSet: "/images/personal-branding-sm.jpg 850w, /images/personal-branding.jpg 1672w",
    width: 1672,
    height: 941,
    contain: true,
    alt: "Founder at a laptop surrounded by connected personal branding, LinkedIn presence, video, and growth insights",
    title: "Personal branding and public presence",
    copy: "For founders, CEOs, directors, business owners and experts who have the experience but not the time to show it.",
  },
  {
    icon: Target,
    src: "/images/client-acquisition.jpg",
    srcSet: "/images/client-acquisition-sm.jpg 850w, /images/client-acquisition.jpg 1672w",
    width: 1672,
    height: 941,
    contain: true,
    alt: "Architectural arches illustrating the journey from business offer to audience discovery, conversations, and client meetings",
    title: "Client acquisition and business growth",
    copy: "For B2B and B2C businesses that want the right customers, not a longer contact list.",
  },
];

const problems = [
  {
    tag: "Problem 01",
    title: "“I know my field, but nobody sees it.”",
    detail: "We draw out your views and experience and turn them into a consistent public voice.",
  },
  {
    tag: "Problem 02",
    title: "“Our content sounds like everyone else’s.”",
    detail: "We start with your position and your own examples before writing anything.",
  },
  {
    tag: "Problem 03",
    title: "“Our leads don’t fit.”",
    detail: "We agree who you want to reach, and why, before any outreach begins.",
  },
];

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="home-headline">
      <div className="hero-art" aria-hidden="true">
        <img src="/images/bridge.webp" fetchPriority="high" alt="" width="1923" height="818"
          srcSet="/images/bridge-sm.webp 850w, /images/bridge.webp 1923w"
          sizes="(max-width: 740px) 155vw, 100vw" />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <Label>Expertise to opportunity</Label>
          <h1 id="home-headline">Be known for<br /><em>what you know.</em></h1>
          <p>Reach the people who need it. The Setu House is a done-for-you partner for founders, executives and businesses. We build your professional presence and your path to relevant customers.</p>
          <div className="actions">
            <a className="button primary" href={bookHref}
              target={isExternalBooking ? "_blank" : undefined}
              rel={isExternalBooking ? "noopener noreferrer" : undefined}>
              <Calendar aria-hidden="true" />Discuss your requirements
            </a>
            <a className="button outline" href="/services">Explore services</a>
          </div>
        </div>
      </div>
    </section>

    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map(loop => <div className="ticker-group" key={loop}>
          <span>Personal Branding</span><span className="ticker-dot"/>
          <span>Client Acquisition</span><span className="ticker-dot"/>
          <span>Research First</span><span className="ticker-dot"/>
          <span>Executive Visibility</span><span className="ticker-dot"/>
          <span>LinkedIn &amp; Email Outreach</span><span className="ticker-dot"/>
          <span>Done For You</span><span className="ticker-dot"/>
        </div>)}
      </div>
    </div>

    <section className="wrap section-pad services" data-reveal="">
      <Label>Two ways we help</Label>
      <h2>Presence and <em>client growth.</em></h2>
      <div className="service-pair">
        {services.map(({ icon: Icon, src, srcSet, width, height, contain, alt, title, copy }) => <a className="service" href="/services" key={title}>
          <div className={`service-image ${contain ? "contain-photo" : ""}`}>
            <img src={src}
              srcSet={srcSet}
              sizes="(max-width: 740px) 90vw, 42vw"
              loading="lazy" width={width} height={height} alt={alt}/>
          </div>
          <h3><Icon size={20} style={{display:"inline", verticalAlign:"-3px", marginRight:"0.45rem", color:"var(--teal)"}} aria-hidden="true"/>{title}</h3>
          <p>{copy}</p>
          <span className="text-link">Explore service <ArrowRight size={15} aria-hidden="true"/></span>
        </a>)}
      </div>
      <p className="section-lead">Start with either one. When you use both, your public presence gives prospects a reason to trust the message that reaches them.</p>
      <div className="section-link-row">
        <a className="text-link" href="/services">See full service details <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </section>

    <BridgeExperience />

    <section className="soft" data-reveal="">
      <div className="wrap section-pad">
        <Label>Why we exist</Label>
        <h2>Good work doesn’t always <em>speak for itself.</em></h2>
        <p className="section-lead">Many capable people are hard to find online, and many sound businesses reach the wrong prospects with generic messages. A setu is a bridge. We exist to close the distance between what you can do and the people who should know about it.</p>
        <div className="proof-grid">
          <article className="proof-card" style={{ gridColumn: "1 / -1" }}>
            <span className="proof-tag">Research insight</span>
            <h3>71% of hidden buyers say thought leadership shows a vendor’s potential value better than marketing or sales material</h3>
            <p className="section-lead">Hidden buyers are people who influence a purchase without leading it. Source: <a className="text-link" href="https://www.edelman.com/insights/hidden-buyer-b2b" target="_blank" rel="noopener noreferrer">Edelman and LinkedIn, 2025 B2B Thought Leadership Impact Report</a>. The survey covered United States professionals, so it does not measure the Indian market.</p>
          </article>
        </div>
        <div className="pillar-row">
          {problems.map(item => <article className="proof-card" key={item.tag}>
            <span className="proof-tag">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>)}
        </div>
      </div>
    </section>

    <Principles label="Why The Setu House" title={<>Built around <em>your goals.</em></>} list={[
      ["Research first", "Strategy comes before posting or prospecting."],
      ["Built around you", "No fixed packages. The scope follows your goals."],
      ["Done for you & clear reporting", "We plan, execute and manage the agreed work. You see what was done, what happened and what changes next."],
    ]} />

    <Process group="faq" label="Questions" title={<>Frequently asked <em>questions.</em></>} ordered={false}
      sections={[
        ["Do I have to create my own content?", "No. We handle creation. We need your input and approval so it stays accurate and sounds like you."],
        ["Do you guarantee results?", "We don’t promise a number of followers, leads or sales. We agree on goals and measures at the start and report against them."],
        ["Do you work with both B2B and B2C businesses?", "Yes. The research and channels differ, so each plan is built separately."],
        ["What does it cost?", "Each engagement is scoped to your requirements, so we quote after an initial conversation."],
      ]} />

    <CloseSection title={<>Tell us what you <em>want to build.</em></>} action="Discuss your requirements"
      text="Share your goal and where you are stuck. We’ll discuss whether we’re the right fit and what an engagement could look like." />
  </>;
}
