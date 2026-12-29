import { Building2, UsersRound } from "lucide-react";
import { AsideText, CloseSection, InteriorHero, Label, Process } from "@/components/site/shared";
import { consult, pageMeta } from "@/lib/site";

export const metadata = pageMeta("/client-acquisition", "B2B & B2C Client Acquisition",
  "Reach the right customers with research-led B2B and B2C client acquisition. Explore how The Setu House handles targeting, outreach and qualification.");
const contact = consult("client-acquisition");

export default function ClientAcquisition() {
  return <>
    <InteriorHero label="Client acquisition"
      title={<>Reach the <em>right buyers.</em></>}
      intro="We help B2B and B2C businesses identify likely customers, start relevant conversations and decide which opportunities deserve follow-up."
      action="Discuss client acquisition" href={contact} image="client-acquisition" alt="Illustrated arches show the journey from business discovery to customer conversations and client meetings"/>
    <AsideText heading={<>Who actually <em>needs your offer?</em></>}>
      <p>A list of names can tell you who fits a job title or lives in a city. It tells you very little about who has a problem you can solve, who makes the decision or why they might act now.</p>
      <p>That’s where we start. Together we define what makes an enquiry worth pursuing, then use research and real responses to decide where to spend time.</p>
    </AsideText>
    <section className="soft">
      <div className="wrap section-pad" data-reveal="">
        <Label>Business and consumer markets</Label>
        <h2>Different buyers, <em>different approaches.</em></h2>
        <div className="markets">
          <article id="b2b">
            <Building2 aria-hidden="true"/>
            <h3>B2B client acquisition</h3>
            <p>We look at company fit, the people involved in a purchase and signs of a business need. A supplier entering a new region, for example, could focus on companies opening facilities there.</p>
            <p>Depending on the scope, we might research accounts, write tailored email or LinkedIn outreach and qualify replies by need, authority and timing.</p>
            <a className="text-link" href={consult("b2b")}>Discuss my B2B goals</a>
          </article>
          <article id="b2c">
            <UsersRound aria-hidden="true"/>
            <h3>B2C customer acquisition</h3>
            <p>We look at what prompts someone to buy, where they compare options and what might hold them back. A local studio, for example, might reach people looking for a first class nearby.</p>
            <p>We could test an invitation to a trial, simplify the enquiry path and follow up with interested people who have asked to hear from you.</p>
            <a className="text-link" href={consult("b2c")}>Discuss my B2C goals</a>
          </article>
        </div>
      </div>
    </section>
    <Process group="acquisition" label="Our process" title={<>From research to <em>qualified interest.</em></>}
      text="We agree on the work and what counts as a useful opportunity before outreach begins. Results depend on your offer, audience and market."
      sections={[
        ["Understand your offer", "We review the problem you solve, how people buy today and what your team needs before following up."],
        ["Define the ideal customer", "We use your strongest customer examples to describe who benefits, what they care about and when the offer won’t fit."],
        ["Research opportunities", "We look for evidence of a need, from a company expanding its team to customers actively comparing services in your area."],
        ["Choose the right channels", "We compare where buyers spend time and how they prefer to hear from businesses. We agree which channels and messages to test first."],
        ["Reach out and qualify", "We run the agreed activity, review replies and ask relevant questions. Your team receives context on the person, their need and the suggested next step."],
        ["Review and improve", "We track replies, qualified enquiries and progress through your sales process. Your team’s feedback helps us refine the audience and message."],
      ]}/>
    <CloseSection title={<>Who would you like <em>to reach?</em></>}
      text="Describe your offer and what a good customer looks like for your business." action="Discuss my acquisition goals" href={contact}/>
  </>;
}
