import type { Metadata } from "next";

export const origin = "https://the-setu-house.fleecydrum256.chatgpt.site";
export const routes = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/case-studies", "Approach"],
  ["/about", "About"],
] as const;

export const consult = (interest: import("./enquiry").Interest) => "/contact?service=" + interest;

export function pageMeta(path: string, name: string, description: string): Metadata {
  const title = path === "/"
    ? "The Setu House | Personal branding and client acquisition"
    : name + " | The Setu House";
  const url = origin + path;
  const image = origin + "/images/share.jpg";
  return {
    title, description, alternates: { canonical: url },
    openGraph: {
      title, description, url, siteName: "The Setu House", type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: "The Setu House — Personal branding and client acquisition" }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

// Verified public contact details for The Setu House.
export const publicContact = {
  email: "thesetuhouse@gmail.com",
  phone: "+91 8799906573",
  whatsapp: "https://wa.me/919764810479",
  instagram: "https://www.instagram.com/thesetuhouse/",
  bookingUrl: "https://cal.com/durvesh-patil-mpp2mh/brand-consultancy-with-tsh",
  office: "Pune, Maharashtra",
  linkedIn: "https://www.linkedin.com/company/the-setu-house/",
};

// Primary booking CTA opens Cal.com directly.
export const bookHref = publicContact.bookingUrl || "/contact";
export const isExternalBooking = Boolean(publicContact.bookingUrl);
