import { AsideText, CloseSection, InteriorHero, Principles, Process } from "@/components/site/shared";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta("/about", "About Us — Why The Setu House",
  "A setu is a bridge. We exist to close the distance between what you can do and the people who should know about it.");

export default function About() {
  return <>
    <InteriorHero label="Why we exist"
      title={<>A setu is <em>a bridge.</em></>}
      intro="We exist to close the distance between what you can do and the people who should know about it."
      action="See why The Setu House" href="#why-us" image="collaboration"
      alt="A glowing architectural bridge connecting a workspace of expertise on the left to an audience of people on the right"/>

    <AsideText heading={<>Good work doesn’t always <em>speak for itself.</em></>}>
      <p>Many capable people are hard to find online, and many sound businesses reach the wrong prospects with generic messages.</p>
      <p>The Setu House is a done-for-you partner for founders, executives and businesses. We build your professional presence and your path to relevant customers.</p>
    </AsideText>

    <div id="why-us">
      <Principles label="Why The Setu House" title={<>Four principles behind <em>our work.</em></>} list={[
        ["Research first", "Strategy comes before posting or prospecting."],
        ["Built around you", "No fixed packages. The scope follows your goals."],
        ["Done for you & clear reporting", "We plan, execute and manage the agreed work. You see what was done, what happened and what changes next."],
      ]}/>
    </div>

    <Process group="problems" label="Problems we work on" title={<>Common gaps we <em>help close.</em></>} ordered={false}
      sections={[
        ["“I know my field, but nobody sees it.”", "We draw out your views and experience and turn them into a consistent public voice."],
        ["“Our content sounds like everyone else’s.”", "We start with your position and your own examples before writing anything."],
        ["“Our leads don’t fit.”", "We agree who you want to reach, and why, before any outreach begins."],
      ]}/>

    <CloseSection title={<>Tell us what you <em>want to build.</em></>} action="Discuss your requirements"
      text="Share your goal and where you are stuck. We’ll discuss whether we’re the right fit and what an engagement could look like."/>
  </>;
}
