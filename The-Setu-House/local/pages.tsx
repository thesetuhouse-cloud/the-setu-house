import * as home from '@/app/page';
import * as services from '@/app/services/page';
import * as caseStudies from '@/app/case-studies/page';
import * as about from '@/app/about/page';
import * as contact from '@/app/contact/page';
import NotFound from '@/app/not-found';
import { Header } from '@/components/site/header';
import { Footer } from '@/components/site/shared';
import { Reveal } from '@/components/site/reveal';
import { CurrentPath } from './navigation';

const pages = new Map([
  ['/', home],
  ['/services', services],
  ['/case-studies', caseStudies],
  ['/about', about],
]);

export async function page(path: string, service?: string) {
  const isContact = path === '/contact';
  const entry = pages.get(path);
  const Page = entry?.default ?? NotFound;
  const content = isContact
    ? await contact.default({ searchParams: Promise.resolve({ service }) }) : <Page />;
  const meta = isContact ? contact.metadata : entry?.metadata;
  const tree = <CurrentPath.Provider value={path}>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main">{content}</main>
    <Footer />
    <Reveal />
  </CurrentPath.Provider>;
  return { tree, meta, status: meta ? 200 : 404 };
}
