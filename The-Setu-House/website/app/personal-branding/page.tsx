import { AsideText, CloseSection, InteriorHero, Principles, Process } from "@/components/site/shared";
import { consult, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/personal-branding", "Personal Branding & Public Presence",
  "Build a credible public presence as a founder, CEO, director or senior professional. Explore a tailored approach to positioning, profile writing and thought leadership.");
const contact = consult("personal-branding");

export default function PersonalBranding() {
  return <>
    <InteriorHero label="Personal branding"
      title={<>Be known for <em>what you know.</em></>}
      intro="You’ve built expertise through years of decisions, experiments and hard work. We help the people outside your company see it too."
      action="Discuss my personal brand" href={contact} image="voice" alt="A business leader explaining her point of view"/>
    <AsideText heading={<>A job title only tells <em>part of the story.</em></>}>
      <p>A potential client looks you up after an introduction. A peer is putting together a panel. A future colleague wants to know how you lead. What can they learn from what’s public?</p>
      <p>A clear profile and a few well-chosen examples give them something to remember and a reason to get in touch. We help you share how you think, what you’ve learned and where you can help.</p>
    </AsideText>
    <div id="profile">
      <Principles label="What we can take on" title={<>A presence that <em>sounds like you.</em></>} list={[
        ["Positioning", "We identify the audience you want to reach, the problems you know well and a perspective you can back up with experience."],
        ["Professional profile", "Your scope might include a LinkedIn headline, an About section or a speaker bio. We connect your current role to specific examples of your work."],
        ["Ideas and publishing", "We can interview you, turn your stories into articles or posts, and manage an agreed publishing schedule with your approval."],
      ]}/>
    </div>
    <Process label="Who it’s for" title={<>Your role shapes <em>your story.</em></>} text="Here’s what the work could look like in different roles."
      group="role-examples" ordered={false} sections={[
        ["Founders and entrepreneurs", "A founder wants a voice in their industry. We could build a series around the customer problem they set out to solve and the decisions that changed their product."],
        ["CEOs and CXOs", "An executive wants prospective hires and partners to understand how they lead. We could refresh their profile and share the thinking behind a difficult leadership decision."],
        ["Directors and senior professionals", "A director wants to join industry conversations beyond their company. We could develop a point of view from recurring challenges and turn it into a talk outline and a public article."],
        ["Business owners and experts", "An entrepreneur’s public profile still describes an earlier role. We could align their bio and examples with the work their business does today."],
      ]}/>
    <section className="soft">
      <AsideText heading={<>Your voice stays <em>yours.</em></>}>
        <p>We begin with a conversation about the people you want to reach and what’s safe to share. We agree on priorities, channels, a review schedule and the support you want us to handle.</p>
        <p>We draft from your experience and ask for your approval before publishing. We review the responses together, looking for useful signals such as relevant introductions, thoughtful questions and invitations.</p>
      </AsideText>
    </section>
    <CloseSection title={<>What should people <em>remember?</em></>}
      text="Tell us what you do and who you’d like to reach." action="Build my public presence" href={contact}/>
  </>;
}
