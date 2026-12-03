/* ==========================================================
 * auth.config.ts — The sign-in "rule card"
 * ----------------------------------------------------------
 * PLAIN ENGLISH: The basic rules for sign-in: where the login
 *   page is, and who may open a protected page.
 * LOGIC: pages.signIn tells Auth.js to send signed-out visitors
 *   to /login. The authorized() callback answers "may this
 *   person in?" It returns true only when someone is signed in.
 * WHY WE NEED IT: proxy.ts uses these rules to guard the
 *   create and edit pages. Keeping the rules in their own file
 *   means proxy.ts does not have to load the database code.
 * LEARNING GAP: providers is an empty list here on purpose.
 *   The real email + password check lives in auth.ts.
 * WHERE THE DATA COMES FROM: The session cookie Auth.js sets
 *   after a good login (signed with AUTH_SECRET).
 * ========================================================== */
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    /* ------------------------------------------------------
     * authorized — "may this person open the page?"
     * PLAIN ENGLISH: Yes if signed in, no if not.
     * LOGIC: auth holds the session (or null). Boolean(...)
     *   turns "a user is there" into true, "nobody" into false.
     *   false makes Auth.js redirect to /login.
     * WHY WE NEED IT: This is what makes the route "protected."
     * LEARNING GAP: This is AUTHENTICATION (are you signed in?),
     *   not AUTHORIZATION (what are you allowed to do?). That's
     *   the W05 quiz question I missed.
     * ------------------------------------------------------ */
    authorized({ auth }) {
      return Boolean(auth?.user);
    },
  },
  providers: [],
} satisfies NextAuthConfig;
