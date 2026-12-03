/* ==========================================================
 * proxy.ts — The guard at the protected doors
 * ----------------------------------------------------------
 * PLAIN ENGLISH: Before the create or edit page opens, check if
 *   the visitor is signed in. If not, send them to /login.
 * LOGIC: NextAuth(authConfig).auth runs the authorized() rule
 *   from auth.config.ts. The matcher list says WHICH addresses
 *   get guarded.
 * WHY WE NEED IT: The W05 assignment requires at least one
 *   protected route that redirects signed-out users to login.
 * LEARNING GAP: Next.js 16 renamed middleware.ts to proxy.ts.
 *   Same job. /meetings/:id/edit means "any meeting number."
 *   Members can still VIEW meetings; only create and edit are
 *   guarded.
 * WHERE THE DATA COMES FROM: The session cookie in the browser.
 * ========================================================== */
import NextAuth from 'next-auth';
import { authConfig } from './auth.config';

export default NextAuth(authConfig).auth;

export const config = {
  matcher: ['/meetings/new', '/meetings/:id/edit'],
};
