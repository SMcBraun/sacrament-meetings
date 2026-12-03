/* ==========================================================
 * scripts/create-bishopric-user.mjs — Make the demo login
 * ----------------------------------------------------------
 * PLAIN ENGLISH: A one-time helper that creates the "users"
 *   table (if it isn't there yet) and adds one bishopric
 *   login, so someone can sign in and manage meetings.
 * LOGIC: Connect to Neon -> CREATE TABLE IF NOT EXISTS ->
 *   scramble the password with bcrypt -> save the user. If the
 *   email is already there, it updates that user instead of
 *   making a copy (ON CONFLICT ... DO UPDATE).
 * WHY WE NEED IT: The W05 assignment needs a working login.
 *   Auth.js checks the typed email and password against this
 *   table, so the table needs at least one real user.
 * LEARNING GAP: We NEVER save the real password. bcrypt turns
 *   it into a scrambled "hash." At sign-in, bcrypt.compare()
 *   checks the typed password against the hash. Same idea as
 *   the hashed passwords in my CSE 340 account table.
 * WHERE THE DATA COMES FROM: The demo email and password below.
 *   DATABASE_URL comes from .env.local (loaded by the
 *   --env-file flag when I run this script).
 * ========================================================== */

/* ----------------------------------------------------------
 * Imports
 * PLAIN ENGLISH: Bring in the Neon connection and bcrypt.
 * LOGIC: Same neon() package lib/meetings-db.ts uses.
 * WHY WE NEED IT: neon runs the SQL; bcrypt scrambles the password.
 * LEARNING GAP: This is a .mjs file (plain JavaScript modules),
 *   so it runs with node directly, no TypeScript needed.
 * ---------------------------------------------------------- */
import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';

/* ----------------------------------------------------------
 * Demo user details
 * PLAIN ENGLISH: The login the bishopric (and my grader) will use.
 * LOGIC: Plain values, used once below.
 * WHY WE NEED IT: The grader needs test credentials to see the
 *   protected pages.
 * LEARNING GAP: This is a DEMO account for a class project only.
 *   A real ward app would never keep a password in the code.
 * ---------------------------------------------------------- */
const DEMO_NAME = 'Waianae Ward Bishopric';
const DEMO_EMAIL = 'bishopric@waianaeward.test';
const DEMO_PASSWORD = 'Sacrament430Ward';

/* ----------------------------------------------------------
 * Safety check — is DATABASE_URL loaded?
 * PLAIN ENGLISH: Stop with a clear message if the database
 *   address is missing.
 * LOGIC: process.exit(1) ends the script with an "error" code.
 * WHY WE NEED IT: A missing address gives a confusing error later.
 * LEARNING GAP: The address comes from .env.local only because
 *   I run: node --env-file=.env.local scripts/create-bishopric-user.mjs
 * ---------------------------------------------------------- */
if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is missing. Run with --env-file=.env.local');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);

/* ----------------------------------------------------------
 * main — create the table, then the user
 * PLAIN ENGLISH: Build the users table if needed, scramble the
 *   password, save the user, and report what happened.
 * LOGIC: bcrypt.hash(password, 10) = scramble with 10 "rounds"
 *   (more rounds = harder to crack, slower to run). RETURNING
 *   sends back the saved row so we can print it.
 * WHY WE NEED IT: auth.ts will look up this user by email.
 * LEARNING GAP: UNIQUE on email means no two users can share an
 *   email. We print the id, name, and email, but never the hash.
 * ---------------------------------------------------------- */
async function main() {
  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL
    )
  `;

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  const rows = await sql`
    INSERT INTO users (name, email, password_hash)
    VALUES (${DEMO_NAME}, ${DEMO_EMAIL}, ${passwordHash})
    ON CONFLICT (email)
    DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash
    RETURNING id, name, email
  `;

  console.log('Bishopric user is ready:', rows[0]);
}

main().catch((error) => {
  console.error('Could not create the bishopric user:', error);
  process.exit(1);
});
