import type { Metadata, Viewport } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/shared";
import { Reveal } from "@/components/site/reveal";
import "./globals.css";

export const metadata: Metadata = {
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fbfaf6" };

export default function RootLayout({ children }: {children: React.ReactNode}) {
  return <html lang="en">
    <head>
      <link rel="preload" href="/fonts/newsreader-latin-standard-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
      <link rel="preload" href="/fonts/dm-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
    </head>
    <body>
      <a className="skip" href="#main">Skip to content</a>
      <Header/>
      <main id="main">{children}</main>
      <Footer/>
      <Reveal/>
    </body>
  </html>;
}
