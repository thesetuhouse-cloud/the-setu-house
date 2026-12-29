import { ArrowRight, Calendar, Mail, MapPin, Phone, Plus } from "lucide-react";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./social-icons";
import { bookHref, isExternalBooking, publicContact, routes } from "@/lib/site";
import { Wordmark } from "./wordmark";
import type { ReactNode } from "react";

export function Footer() {
  const { email, phone, whatsapp, instagram, linkedIn, office, bookingUrl } = publicContact;
  const emailHref = email ? `mailto:${email}` : "/contact";
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-cta">
        <div>
          <span className="footer-eyebrow">Get in touch</span>
          <h2>Start a project with us</h2>
        </div>
        <a className="footer-pill" href={emailHref}>
          <span>{email || "Contact us"}</span>
          <ArrowRight size={18} aria-hidden="true"/>
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <span className="footer-eyebrow">Socials</span>
          <ul>
            {instagram && <li><a href={instagram} target="_blank" rel="noopener noreferrer"><InstagramIcon size={16}/> Instagram</a></li>}
            {linkedIn && <li><a href={linkedIn} target="_blank" rel="noopener noreferrer"><LinkedInIcon size={16}/> LinkedIn</a></li>}
            {whatsapp && <li><a href={whatsapp} target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={16}/> WhatsApp</a></li>}
          </ul>
        </div>

        <div className="footer-col">
          <span className="footer-eyebrow">Company</span>
          <nav aria-label="Footer">
            {routes.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
            <a href="/contact">Contact</a>
          </nav>
        </div>

        <div className="footer-col">
          <span className="footer-eyebrow">Get in touch</span>
          <ul>
            {email && <li><a href={`mailto:${email}`}><Mail size={15} aria-hidden="true"/> {email}</a></li>}
            {phone && <li><a href={`tel:${phone.replace(/[^0-9+]/g, "")}`}><Phone size={15} aria-hidden="true"/> {phone}</a></li>}
            {bookingUrl && <li><a href={bookingUrl} target="_blank" rel="noopener noreferrer"><Calendar size={15} aria-hidden="true"/> Book a meeting</a></li>}
          </ul>
        </div>

        <div className="footer-col">
          <span className="footer-eyebrow">Location</span>
          {office ? (
            <p className="footer-address"><MapPin size={15} aria-hidden="true"/> {office}</p>
          ) : (
            <div className="footer-location-slot">
              <MapPin size={18} aria-hidden="true"/>
              <span>Add your city, office address &amp; Google Maps link</span>
            </div>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <Wordmark />
        <small>© {new Date().getFullYear()} The Setu House</small>
      </div>
    </div>
  </footer>;
}

export function Label({ children, centered = false }: { children: ReactNode, centered?: boolean }) {
  return <span className={centered ? "label center" : "label"}>{children}</span>;
}

export function LineBridge() {
  return <svg viewBox="0 0 670 370" fill="none" className="line-bridge" aria-hidden="true">
    {Array.from({ length: 22 }, (_, i) => <path d={`M${i * 11} 380C ${110 + i * 10} ${-110 + i * 11} ${550 + i * 5} ${-110 + i * 8} ${670 + i * 4} 380`} key={i} stroke="currentColor" strokeWidth=".9" />)}
  </svg>;
}

export function CloseSection({ title, action = "Book a call", href = bookHref, text }: {
  title: ReactNode, action?: string, href?: string, text: string
}) {
  const external = href === bookHref && isExternalBooking;
  return <section className="closing">
    <LineBridge />
    <div className="wrap closing-inner">
      <div><h2>{title}</h2><p>{text}</p></div>
      <a className="button light" href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}>
        <Calendar size={20} aria-hidden="true" />{action}
      </a>
    </div>
  </section>;
}

export type Step = [string, string];
export function Steps({ sections, group, ordered = false }: { sections: Step[], group: string, ordered?: boolean }) {
  return <div className={ordered ? "steps ordered" : "steps"}>
    {sections.map(([name, text], i) =>
      <details key={name} name={group} open={i === 0}>
        <summary>{ordered && <span className="step-no">{i + 1}</span>}
          <span>{name}</span><Plus size={22} strokeWidth={1.7} aria-hidden="true" />
        </summary>
        <p>{text}</p>
      </details>
    )}
  </div>;
}

export function Process({ sections, group, label, title, text, ordered = true }: {
  sections: Step[], group: string, label: string, title: ReactNode, text?: string, ordered?: boolean
}) {
  return <section className="wrap section-pad split-block" data-reveal="">
    <div className="intro">
      <Label>{label}</Label>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
    <Steps sections={sections} group={group} ordered={ordered} />
  </section>;
}

export type Photo = "voice" | "conversation" | "bridge" | "collaboration" | "research" | "personal-branding" | "client-acquisition";

const photoExt: Record<Photo, string> = {
  voice: "webp",
  conversation: "webp",
  bridge: "webp",
  collaboration: "jpg",
  research: "jpg",
  "personal-branding": "jpg",
  "client-acquisition": "jpg",
};

export function InteriorHero({ label, title, intro, action, href, image, alt }: {
  label: string, title: ReactNode, intro: string, action: string, href: string, image: Photo, alt: string
}) {
  const ext = photoExt[image];
  const fullW = image === "bridge" ? 1923 : image === "personal-branding" || image === "client-acquisition" ? 1672 : 1536;
  return <section className="inside-hero">
    <div className="wrap inside-grid">
      <div className="intro">
        <Label>{label}</Label>
        <h1>{title}</h1>
        <p>{intro}</p>
        <a className="button primary" href={href}>{action}</a>
      </div>
      <div className={`inside-image ${image}`}>
        <img alt={alt} src={`/images/${image}.${ext}`} fetchPriority="high"
          srcSet={`/images/${image}-sm.${ext} 850w, /images/${image}.${ext} ${fullW}w`}
          sizes={image === "bridge" ? "100vw" : "(max-width: 760px) 100vw, 48vw"} />
      </div>
    </div>
  </section>;
}

export function Principles({ title, label, list }: { title: ReactNode, label: string, list: Step[] }) {
  return <section className="principles" data-reveal="">
    <div className="wrap section-pad">
      <Label>{label}</Label>
      <h2>{title}</h2>
      <div className="principle-row">
        {list.map(([head, copy]) => <article key={head}><h3>{head}</h3><p>{copy}</p></article>)}
      </div>
    </div>
  </section>;
}

export function AsideText({ heading, children }: { heading: ReactNode, children: ReactNode }) {
  return <section className="wrap section-pad split-block story" data-reveal="">
    <h2>{heading}</h2>
    <div>{children}</div>
  </section>;
}
