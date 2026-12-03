/* ==========================================================
 * app/login/page.tsx — The /login page
 * ----------------------------------------------------------
 * PLAIN ENGLISH: The page where a bishopric member signs in.
 * LOGIC: Reads callbackUrl from the web address (the page they
 *   were trying to open) and hands it to LoginForm. If there
 *   is none, they go to /meetings after login.
 * WHY WE NEED IT: auth.config.ts sends signed-out visitors here.
 * LEARNING GAP: In Next.js 16, searchParams is a Promise, so we
 *   "await" it. This page also has its OWN metadata (title +
 *   description + Open Graph), which counts as route-specific
 *   metadata.
 * WHERE THE DATA COMES FROM: The ?callbackUrl=... part of the
 *   address, added by Auth.js when it redirects here.
 * ========================================================== */
import type { Metadata } from 'next';
import LoginForm from '@/components/LoginForm';

/* ----------------------------------------------------------
 * metadata — this page's own "folder label" (W05)
 * PLAIN ENGLISH: The tab title, search description, and share
 *   preview for the sign-in page.
 * LOGIC: title 'Bishopric Sign In' + the root template becomes
 *   "Bishopric Sign In | Waianae Ward". openGraph is this page's
 *   own share preview.
 * WHY WE NEED IT: Without its own openGraph, a shared /login
 *   link would show the general site preview instead.
 * LEARNING GAP: A page's openGraph REPLACES the root layout's
 *   whole openGraph bundle (a shallow merge), so siteName, type,
 *   and locale must be listed here too or they disappear.
 * ---------------------------------------------------------- */
export const metadata: Metadata = {
  title: 'Bishopric Sign In',
  description:
    'Sign in to create and edit Waianae Ward sacrament meeting programs.',
  openGraph: {
    title: 'Bishopric Sign In | Waianae Ward',
    description:
      'Sign in to create and edit Waianae Ward sacrament meeting programs.',
    siteName: 'Waianae Ward Sacrament Meeting Planner',
    type: 'website',
    locale: 'en_US',
  },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;

  return (
    <div className="mx-auto max-w-md px-4 py-10">
      <h1 className="font-heading text-3xl font-bold text-navy">
        Bishopric Sign In
      </h1>
      <p className="mb-6 mt-2 text-gray-700">
        Sign in to create and edit sacrament meeting programs.
      </p>
      <LoginForm callbackUrl={callbackUrl || '/meetings'} />
    </div>
  );
}
