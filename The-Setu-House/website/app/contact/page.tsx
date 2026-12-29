import { Calendar, Mail, MapPin, Phone } from "lucide-react";
import { Label, LineBridge } from "@/components/site/shared";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/site/social-icons";
import { isInterest } from "@/lib/enquiry";
import { pageMeta, publicContact } from "@/lib/site";

export const metadata = pageMeta("/contact", "Contact",
  "Tell The Setu House what you want to build, book a discovery call directly, or reach us on WhatsApp, LinkedIn, Instagram, email or phone.");

function formatWhatsApp(raw: string) {
  if (!raw) return "";
  if (raw.startsWith("http://") || raw.startsWith("https://")) return raw;
  return "https://wa.me/" + raw.replace(/\D/g, "");
}

export default async function Contact({ searchParams }: { searchParams: Promise<{service?: string}> }) {
  const { service } = await searchParams;
  const { email, phone, whatsapp, instagram, bookingUrl, office, linkedIn } = publicContact;
  const waHref = formatWhatsApp(whatsapp);
  const hasDirectContact = Boolean(email || phone || waHref || instagram || bookingUrl || office || linkedIn);

  return <section className="contact">
    <div className="wrap contact-layout">
      <div className="intro">
        <Label>Contact</Label>
        <h1>Tell us what you <em>want to build.</em></h1>
        <p>Share your goal and where you are stuck, or book a call directly on Cal.com. We’ll discuss whether we’re the right fit and what an engagement could look like.</p>

        <div className="contact-channels">
          {bookingUrl && <a className="button primary" href={bookingUrl} target="_blank" rel="noopener noreferrer">
            <Calendar aria-hidden="true"/>Book a meeting
          </a>}

          {hasDirectContact && <address>
            {waHref && <a href={waHref} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={18}/> WhatsApp (+91 97648 10479)
            </a>}
            {email && <a href={`mailto:${email}`}>
              <Mail size={18} aria-hidden="true"/> {email}
            </a>}
            {phone && <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`}>
              <Phone size={18} aria-hidden="true"/> {phone}
            </a>}
            {instagram && <a href={instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon size={18}/> Instagram (@thesetuhouse)
            </a>}
            {linkedIn && <a href={linkedIn} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon size={18}/> LinkedIn (The Setu House)
            </a>}
            {office && <p style={{display: "inline-flex", alignItems: "center", gap: ".55rem", margin: 0}}><MapPin size={18} aria-hidden="true"/> {office}</p>}
          </address>}
        </div>
        <LineBridge/>
      </div>
      <EnquiryForm interest={isInterest(service) ? service : ""} />
    </div>
  </section>;
}
