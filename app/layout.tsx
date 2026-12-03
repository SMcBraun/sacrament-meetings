/* ==========================================================
 * app/layout.tsx — Root layout (the frame around every page)
 * ----------------------------------------------------------
 * PLAIN ENGLISH: Loads the fonts, sets the site-wide labels
 *   (metadata), and puts the Header on top, the page in the
 *   middle, and the Footer at the bottom.
 * LOGIC: next/font/google loads Inter (body text) and Lora
 *   (headings). Their CSS variables are used in globals.css.
 *   The metadata object is the DEFAULT for every page.
 * WHY WE NEED IT: The assignment requires a Google Font loaded
 *   with next/font, and a root layout that only "composes"
 *   (puts pieces together). W05 requires site-level metadata.
 * LEARNING GAP: dynamic = 'force-dynamic' makes the Header's
 *   date fresh on every visit instead of frozen at build time.
 *   <main> lives here, so pages should NOT add another <main>.
 * ========================================================== */
import type { Metadata } from 'next';
import { Inter, Lora } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });
const lora = Lora({ variable: '--font-lora', subsets: ['latin'] });

/* ----------------------------------------------------------
 * metadata — the site-wide "folder label" (W05)
 * PLAIN ENGLISH: The default title, description, and share
 *   preview for every page on the site.
 * LOGIC: title.default is used when a page has no title of its
 *   own. title.template wraps a page's own title: %s is
 *   replaced by that title, so "Bishopric Sign In" becomes
 *   "Bishopric Sign In | Waianae Ward". openGraph is what share
 *   previews (Teams, texts, social media) read.
 * WHY WE NEED IT: The W05 assignment requires site-level
 *   metadata (default title + description) in the root layout.
 * LEARNING GAP: No Open Graph IMAGE yet. My only picture is
 *   hero.svg, and most share previews do not show SVG files.
 *   A PNG or JPG (1200 x 630) would be needed, so I documented
 *   that instead, which the assignment allows. Metadata goes in
 *   the page's <head>, so I check it with View Page Source.
 * ---------------------------------------------------------- */
export const metadata: Metadata = {
  title: {
    default: 'Sacrament Meeting Planner | Waianae Ward',
    template: '%s | Waianae Ward',
  },
  description:
    'Plan, view, and print sacrament meeting programs for the Waianae Ward, Makakilo Stake.',
  applicationName: 'Sacrament Meeting Planner',
  openGraph: {
    title: 'Sacrament Meeting Planner | Waianae Ward',
    description:
      'Plan, view, and print sacrament meeting programs for the Waianae Ward, Makakilo Stake.',
    siteName: 'Waianae Ward Sacrament Meeting Planner',
    type: 'website',
    locale: 'en_US',
  },
};

export const dynamic = 'force-dynamic';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
