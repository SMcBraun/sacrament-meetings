/* ==========================================================
 * components/Header.tsx — Top bar: ward name, date, menu, sign-in
 * ----------------------------------------------------------
 * PLAIN ENGLISH: Shows the ward name, today's date, the menu,
 *   and a "Bishopric sign in" link OR the signed-in name with
 *   a Sign out button.
 * LOGIC: new Date() gets today; toLocaleDateString formats it in
 *   Hawaii time. await auth() asks "who is signed in?" (null if
 *   nobody). NavLinks is placed inside.
 * WHY WE NEED IT: The assignment requires the header to show the
 *   ward name and current date. W05 adds sign-in and sign-out.
 * LEARNING GAP: This is a Server Component (no 'use client'), so
 *   it can be "async" and call auth() directly. The Sign out
 *   button is a tiny form that calls a Server Action.
 *   print:hidden hides the header when the program is printed.
 * WHERE THE DATA COMES FROM: The session cookie, read by auth().
 * ========================================================== */
import Link from 'next/link';
import NavLinks from './NavLinks';
import { auth } from '@/auth';
import { signOutAction } from '@/lib/auth-actions';

const WARD_NAME = 'Waianae Ward';

export default async function Header() {
  const session = await auth();

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Pacific/Honolulu',
  });

  return (
    <header className="bg-navy text-white print:hidden">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link href="/" className="font-heading text-2xl font-bold">
            {WARD_NAME}
          </Link>
          <p className="text-sm text-white/80">{today}</p>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <NavLinks />
          {session?.user ? (
            <form action={signOutAction} className="flex items-center gap-3 text-sm">
              <span className="text-white/80">
                Signed in as {session.user.name}
              </span>
              <button
                type="submit"
                className="rounded-full border border-white px-3 py-1 font-semibold hover:bg-white/15"
              >
                Sign out
              </button>
            </form>
          ) : (
            <Link
              href="/login"
              className="text-sm font-semibold underline underline-offset-4 hover:text-white/80"
            >
              Bishopric sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
