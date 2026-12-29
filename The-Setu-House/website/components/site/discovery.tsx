"use client";
import { Fragment, useState } from "react";
import { BriefcaseBusiness, Building2, ChevronDown, Rocket, UsersRound, Crown, Check } from "lucide-react";
import { consult } from "@/lib/site";
import type { Interest } from "@/lib/enquiry";
import { Label } from "./shared";

const audiences = [
  { icon: Rocket, title: "Founders & Entrepreneurs", text: "Tell the story behind your business in your own voice so prospective customers and partners understand why you started it.", interest: "personal-branding", link: "Explore founder branding" },
  { icon: Crown, title: "CEOs & CXOs", text: "Give customers, peers and potential hires a clear picture of how you lead, what you believe and where you’re taking the company.", interest: "personal-branding", link: "Explore executive branding" },
  { icon: BriefcaseBusiness, title: "Directors & Senior Leaders", text: "Share the judgement behind your biggest decisions and build a reputation beyond your current organisation.", interest: "personal-branding", link: "Explore professional presence" },
  { icon: Building2, title: "B2B Businesses", text: "Identify companies with a reason to buy, find the people involved in the decision and start a conversation that’s relevant to them.", interest: "client-acquisition#b2b", link: "Explore B2B acquisition" },
  { icon: UsersRound, title: "B2C Businesses", text: "Pinpoint the need that brings someone to your business and make it easier for interested customers to take the next step.", interest: "client-acquisition#b2c", link: "Explore B2C acquisition" },
];

export function Audience() {
  const [selected, select] = useState<number | null>(null);
  const detail = selected === null ? null : audiences[selected];
  return <section id="who-we-help" className="audience" aria-labelledby="audience-title">
    <div className="wrap">
      <h2 id="audience-title"><Label centered>Who we help</Label></h2>
      <div className="audience-options">
        {audiences.map(({icon: Icon, title}, i) =>
          <Fragment key={title}>
            <button type="button" aria-controls={`audience-description-${i}`} aria-expanded={i === selected}
              onClick={() => select(i === selected ? null : i)}>
              <Icon size={32} strokeWidth={1.45} aria-hidden="true" />
              <span>{title}</span>
              <ChevronDown size={16} strokeWidth={1.7} aria-hidden="true" />
            </button>
            <div id={`audience-description-${i}`} className="audience-detail" aria-live="polite" hidden={i !== selected}>
              {detail && i === selected && <div className="audience-description">
                <p>{detail.text}</p>
                <a className="text-link" href={`/${detail.interest}`}>{detail.link}</a>
              </div>}
            </div>
          </Fragment>)}
      </div>
    </div>
  </section>;
}

type Goal = { choice: string, interest: Interest, heading: string, text: string, explore: string };
const goals: Goal[] = [
  { choice: "Build my personal brand", interest: "personal-branding", heading: "What should people know you for?", text: "We’ll start with the work you’re proud of and the audience you want to reach. Together, we’ll choose the ideas that deserve a bigger audience.", explore: "/personal-branding" },
  { choice: "Improve my professional presence", interest: "personal-branding", heading: "Does your profile reflect your role today?", text: "We’ll compare how you present yourself today with the responsibilities you’ve taken on, then shape your profile and content around that experience.", explore: "/personal-branding#profile" },
  { choice: "Acquire more B2B clients", interest: "b2b", heading: "Which companies have a reason to talk?", text: "We’ll define a good-fit account, look for signs of a real need and choose whom to approach with a specific reason to connect.", explore: "/client-acquisition#b2b" },
  { choice: "Reach more B2C customers", interest: "b2c", heading: "What brings someone to your business?", text: "We’ll look at who’s likely to buy, what triggers that need and where people look for options. Then we’ll test a clear invitation to take the next step.", explore: "/client-acquisition#b2c" },
  { choice: "Explore a custom growth strategy", interest: "both", heading: "Where could visibility help your business?", text: "We’ll look at your reputation alongside your customer pipeline. From there, we’ll agree on which part to tackle first and how to tell if it’s working.", explore: "/about" },
];

export function Discovery() {
  const [active, setActive] = useState(0);
  const goal = goals[active];
  return <section className="discovery" data-reveal="">
    <div className="wrap section-pad split-block">
      <div>
        <Label>Find your starting point</Label>
        <h2 id="goal-title">What would you like <em>to achieve?</em></h2>
        <div className="choices" role="radiogroup" aria-labelledby="goal-title">
          {goals.map(({ choice }, i) =>
            <label key={choice}>
              <input type="radio" name="goal" checked={active === i} onChange={() => setActive(i)}/>
              <span className="radio"><Check size={14} aria-hidden="true"/></span>{choice}
            </label>)}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="suggestion">
        <div key={goal.choice}>
          <h3>{goal.heading}</h3>
          <p>{goal.text}</p>
          <div className="actions">
            <a className="button primary" href={consult(goal.interest)}>Discuss my goals</a>
            <a className="text-link" href={goal.explore}>{goal.interest === "both" ? "About the house" : "Explore the service"}</a>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
