/* ==========================================================
 * auth.ts — Checks the email and password at sign-in
 * ----------------------------------------------------------
 * PLAIN ENGLISH: The "ID checker at the door." When someone
 *   signs in, it finds their email in the users table and
 *   checks their password.
 * LOGIC: NextAuth() takes the rule card (authConfig) and adds
 *   the Credentials provider (email + password). authorize()
 *   checks the form with Zod -> finds the user -> compares the
 *   password with bcrypt -> returns the user, or null for "no."
 * WHY WE NEED IT: The W05 assignment needs sign-in and sign-out.
 *   This file gives us auth (who is signed in?), signIn, and
 *   signOut to use in the login form, Header, and Server Actions.
 * LEARNING GAP: null means "wrong email or password." We never
 *   say WHICH one was wrong, so a stranger can't guess emails.
 * WHERE THE DATA COMES FROM: The "users" table in Neon (made by
 *   scripts/create-bishopric-user.mjs). DATABASE_URL and
 *   AUTH_SECRET come from .env.local (laptop) or Vercel (online).
 * ========================================================== */
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { authConfig } from './auth.config';

/* ----------------------------------------------------------
 * DbUser + sql
 * PLAIN ENGLISH: The shape of one row in the users table, and
 *   the database connection.
 * LOGIC: Same neon() connection style as lib/meetings-db.ts.
 * WHY WE NEED IT: TypeScript checks we use the right columns.
 * LEARNING GAP: "as string" tells TypeScript the address exists.
 * ---------------------------------------------------------- */
type DbUser = {
  id: number;
  name: string;
  email: string;
  password_hash: string;
};

const sql = neon(process.env.DATABASE_URL as string);

/* ----------------------------------------------------------
 * getUserByEmail — find one user
 * PLAIN ENGLISH: "Is there a user with this email?"
 * LOGIC: SELECT ... WHERE email = the typed email. rows[0] is
 *   the user, or undefined if there is none.
 * WHY WE NEED IT: authorize() needs the saved password hash.
 * LEARNING GAP: ${email} inside sql`...` is SAFE. Neon sends it
 *   separately, which blocks SQL injection (same as $1 in CSE 340).
 * ---------------------------------------------------------- */
async function getUserByEmail(email: string): Promise<DbUser | undefined> {
  const rows = (await sql`
    SELECT id, name, email, password_hash
    FROM users
    WHERE email = ${email}
  `) as DbUser[];
  return rows[0];
}

/* ----------------------------------------------------------
 * LoginSchema — the Zod check for the login form
 * PLAIN ENGLISH: The email must look like an email, and the
 *   password can't be blank.
 * LOGIC: safeParse() returns success true/false instead of crashing.
 * WHY WE NEED IT: Never trust what the browser sends.
 * LEARNING GAP: Same Zod tool as lib/actions.ts uses for meetings.
 * ---------------------------------------------------------- */
const LoginSchema = z.object({
  email: z.email(),
  password: z.string().min(1),
});

/* ----------------------------------------------------------
 * NextAuth setup — export the sign-in tools
 * PLAIN ENGLISH: Turn on sign-in with email + password, and
 *   hand out auth, signIn, and signOut to the rest of the app.
 * LOGIC: ...authConfig copies the rule card, then we add the
 *   Credentials provider with our authorize() check.
 * WHY WE NEED IT: The login form calls signIn, the Header calls
 *   auth and signOut, and the Server Actions call auth.
 * LEARNING GAP: Auth.js returns id as text, so String(user.id).
 * ---------------------------------------------------------- */
export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = LoginSchema.safeParse(credentials);
        if (parsed.success === false) return null;

        const email = parsed.data.email.trim().toLowerCase();
        const user = await getUserByEmail(email);
        if (user === undefined) return null;

        const passwordsMatch = await bcrypt.compare(
          parsed.data.password,
          user.password_hash
        );
        if (passwordsMatch === false) return null;

        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
});
