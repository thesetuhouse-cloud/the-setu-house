"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { consult } from "@/lib/site";

interface Scene {
  step: string;
  phase: string;
  headline: string;
  copy: string;
  tags: string[];
}

const scenes: Scene[] = [
  {
    step: "01",
    phase: "The Gap",
    headline: "Having a great business means nothing if the right people never find you.",
    copy: "You know what you offer. You know the value you bring. But are you reaching the people who actually need it?",
    tags: ["Unclear target audience", "Generic communication", "Missed opportunities"],
  },
  {
    step: "02",
    phase: "The Understanding",
    headline: "First, we identify who you should be reaching.",
    copy: "We understand your business, define your ideal customer, and identify the decision-makers who are most relevant to what you offer.",
    tags: ["Industry categories", "Company profile", "Decision-makers", "Business requirements"],
  },
  {
    step: "03",
    phase: "The Research",
    headline: "Then, we find the right people.",
    copy: "We go beyond random lists and generic databases. We research the market, identify relevant prospects, and look for opportunities that align with your business.",
    tags: ["Company discovery", "Buying signals", "Verified decision-makers"],
  },
  {
    step: "04",
    phase: "The Connection",
    headline: "Because reaching the right people is only half the job.",
    copy: "We develop relevant messaging around your business, your value proposition, and the people you’re approaching. Every interaction should have a reason to exist.",
    tags: ["Customer-specific insights", "Tailored value proposition", "Personalised outreach"],
  },
  {
    step: "05",
    phase: "The Conversation",
    headline: "We turn research into meaningful conversations.",
    copy: "Through structured outreach and consistent follow-up, we help your business reach relevant decision-makers and create opportunities to start the right conversations.",
    tags: ["Purposeful outreach", "Relevant replies", "Discovery meetings"],
  },
  {
    step: "06",
    phase: "The Opportunity",
    headline: "That’s what happens when you build the right connection.",
    copy: "From understanding your market to reaching the people who matter, The Setu House helps bridge the gap between your business and its ideal customers.",
    tags: ["Structured acquisition", "Qualified opportunities", "Long-term growth"],
  },
];

export function BridgeExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setActive(5);
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const root = sectionRef.current;
      if (!root) return;

      const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-bridge-scene]"));
      const viewportMid = window.innerHeight * 0.48;
      let current = 0;
      for (let i = 0; i < cards.length; i++) {
        const rect = cards[i].getBoundingClientRect();
        if (rect.top <= viewportMid) current = i;
      }
      setActive(current);

      const first = cards[0]?.getBoundingClientRect();
      const last = cards[cards.length - 1]?.getBoundingClientRect();
      if (first && last) {
        const start = first.top + window.scrollY - window.innerHeight * 0.55;
        const end = last.top + window.scrollY - window.innerHeight * 0.35;
        const raw = end > start ? (window.scrollY - start) / (end - start) : 1;
        setProgress(Math.min(1, Math.max(0, raw)));
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const stageClass = [
    "bridge-stage-card",
    active >= 1 ? "has-piers" : "",
    active >= 2 ? "has-arches" : "",
    active >= 3 ? "has-deck" : "",
    active >= 4 ? "has-flow" : "",
    active >= 5 ? "has-complete" : "",
  ].filter(Boolean).join(" ");

  return (
    <section className="bridge-experience" id="how-we-bridge" ref={sectionRef} aria-labelledby="bridge-title">
      <div className="wrap">
        <div className="bridge-header" data-reveal="">
          <span className="label">Client acquisition · The Setu</span>
          <h2 id="bridge-title">Your ideal customers are out there.<br/><em>We help you build the bridge.</em></h2>
          <p>Scroll through how we turn disconnected prospecting into a structured, purposeful path from your business to your Ideal Customer Profile.</p>
        </div>

        <div className="bridge-layout">
          {/* Sticky visual stage */}
          <div className="bridge-sticky">
            <div className={stageClass} data-bridge-stage="">
              <div className="stage-topbar">
                <span className="stage-step">Stage {scenes[active].step} / 06</span>
                <span className="stage-phase">{scenes[active].phase}</span>
              </div>

              <div className="stage-meter" aria-hidden="true">
                <span style={{ transform: `scaleX(${Math.max(0.08, progress)})` }} />
              </div>

              <svg viewBox="0 0 760 360" className="bridge-svg" role="img"
                aria-label="Scroll-driven architectural bridge connecting your business on the left to your ideal customer on the right">
                <defs>
                  <linearGradient id="waterGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#13263a" stopOpacity="0.06"/>
                    <stop offset="50%" stopColor="#226964" stopOpacity="0.14"/>
                    <stop offset="100%" stopColor="#13263a" stopOpacity="0.06"/>
                  </linearGradient>
                </defs>

                {/* Waterline / The Gap */}
                <rect x="170" y="274" width="420" height="46" rx="6" fill="url(#waterGrad)"/>
                <line x1="40" y1="274" x2="720" y2="274" stroke="#b9c9c6" strokeWidth="1.5"/>

                {/* Obstacle markers inside the gap (fade away as bridge completes) */}
                <g className="svg-gap-noise" fill="#50636b" fontSize="11" fontWeight="600" textAnchor="middle">
                  <text x="380" y="218">THE GAP</text>
                  <line x1="275" y1="230" x2="485" y2="230" stroke="#9ab0ad" strokeDasharray="4 6" strokeWidth="1.5"/>
                  <text x="380" y="250" fontSize="10" fontWeight="500">Unclear targeting · Generic outreach · Missed timing</text>
                </g>

                {/* Left Platform: Your Business */}
                <g className="svg-shore-left">
                  <rect x="34" y="210" width="144" height="64" rx="8" fill="#13263A"/>
                  <rect x="46" y="182" width="120" height="28" rx="6" fill="#226964"/>
                  <text x="106" y="200" fill="#FAF9F5" fontSize="11.5" fontWeight="700" textAnchor="middle">YOUR BUSINESS</text>
                  <text x="106" y="236" fill="#d8e3ea" fontSize="10.5" textAnchor="middle">Offer &amp; Value</text>
                  <text x="106" y="254" fill="#b78f50" fontSize="10" fontWeight="600" textAnchor="middle">Where you are</text>
                </g>

                {/* Right Platform: Ideal Customer (ICP) */}
                <g className="svg-shore-right">
                  <rect x="582" y="210" width="144" height="64" rx="8" fill="#13263A"/>
                  <rect x="594" y="182" width="120" height="28" rx="6" fill="#B78F50"/>
                  <text x="654" y="200" fill="#13263A" fontSize="11.5" fontWeight="700" textAnchor="middle">IDEAL CUSTOMER</text>
                  <text x="654" y="236" fill="#d8e3ea" fontSize="10.5" textAnchor="middle">Decision-Makers</text>
                  <text x="654" y="254" fill="#abdad0" fontSize="10" fontWeight="600" textAnchor="middle">Where you want to be</text>
                </g>

                {/* Stage 2: Foundation Piers & ICP Beacon */}
                <g className="svg-piers">
                  <rect x="216" y="168" width="18" height="106" rx="3" fill="#13263A"/>
                  <rect x="371" y="180" width="18" height="94" rx="3" fill="#226964"/>
                  <rect x="526" y="168" width="18" height="106" rx="3" fill="#13263A"/>
                  <circle cx="225" cy="154" r="6" fill="#B78F50"/>
                  <circle cx="380" cy="166" r="6" fill="#B78F50"/>
                  <circle cx="535" cy="154" r="6" fill="#B78F50"/>
                </g>

                {/* Stage 3: Research Arches & Prospect Nodes */}
                <g className="svg-arches" fill="none" strokeLinecap="round">
                  <path d="M178 210 Q 225 110 380 180" stroke="#226964" strokeWidth="3.5"/>
                  <path d="M380 180 Q 535 110 582 210" stroke="#226964" strokeWidth="3.5"/>
                  <path d="M225 210 Q 380 120 535 210" stroke="#B78F50" strokeWidth="2" strokeDasharray="5 5"/>
                  <circle cx="275" cy="146" r="4.5" fill="#FAF9F5" stroke="#226964" strokeWidth="2.5"/>
                  <circle cx="380" cy="134" r="5.5" fill="#B78F50" stroke="#13263A" strokeWidth="2"/>
                  <circle cx="485" cy="146" r="4.5" fill="#FAF9F5" stroke="#226964" strokeWidth="2.5"/>
                </g>

                {/* Stage 4: Bridge Deck & Personalised Messaging Span */}
                <g className="svg-deck">
                  <rect x="174" y="198" width="412" height="14" rx="4" fill="#13263A"/>
                  <line x1="178" y1="198" x2="582" y2="198" stroke="#B78F50" strokeWidth="2.5"/>
                  <line x1="225" y1="154" x2="225" y2="198" stroke="#13263A" strokeWidth="2"/>
                  <line x1="380" y1="166" x2="380" y2="198" stroke="#226964" strokeWidth="2"/>
                  <line x1="535" y1="154" x2="535" y2="198" stroke="#13263A" strokeWidth="2"/>
                </g>

                {/* Stage 5: Conversations Flowing Across the Bridge */}
                <g className="svg-flow">
                  <line x1="190" y1="186" x2="570" y2="186" stroke="#226964" strokeWidth="2" strokeDasharray="8 10"/>
                  <circle className="flow-dot d1" cx="240" cy="186" r="5.5" fill="#B78F50"/>
                  <circle className="flow-dot d2" cx="380" cy="186" r="5.5" fill="#226964"/>
                  <circle className="flow-dot d3" cx="515" cy="186" r="5.5" fill="#B78F50"/>
                </g>

                {/* Stage 6: Completed Setu Keystone */}
                <g className="svg-complete">
                  <rect x="306" y="70" width="148" height="30" rx="15" fill="#13263A"/>
                  <text x="380" y="89" fill="#FAF9F5" fontSize="11" fontWeight="700" textAnchor="middle" letterSpacing="1">SETU COMPLETE</text>
                  <line x1="380" y1="100" x2="380" y2="128" stroke="#B78F50" strokeWidth="2" strokeDasharray="3 3"/>
                </g>
              </svg>
            </div>
          </div>

          {/* Scrolling 6-scene narrative */}
          <div className="bridge-scenes">
            {scenes.map((scene, i) => (
              <article
                key={scene.step}
                data-bridge-scene={i}
                className={`bridge-scene ${active === i ? "is-active" : ""}`}>
                <div className="scene-meta">
                  <span className="scene-no">{scene.step}</span>
                  <span className="scene-phase">{scene.phase}</span>
                </div>
                <h3>{scene.headline}</h3>
                <p>{scene.copy}</p>
                <div className="scene-tags">
                  {scene.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
              </article>
            ))}

            <div className="bridge-cta-card">
              <span className="label">Let’s build your bridge</span>
              <h3>Ready to reach the buyers who actually need your offer?</h3>
              <p>Tell us about your business, your customers, and where you want to grow. Let’s work out the right way to get you there.</p>
              <a className="button primary" href={consult("client-acquisition")}>
                Build My Growth Strategy <ArrowRight size={18} aria-hidden="true"/>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
