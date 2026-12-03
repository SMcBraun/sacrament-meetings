'use server';

/* ==========================================================
 * lib/auth-actions.ts — Server Actions for sign-in and sign-out
 * ----------------------------------------------------------
 * PLAIN ENGLISH: The code that runs on the SERVER when someone
 *   clicks "Sign in" on the login form or "Sign out" in the Header.
 * LOGIC: authenticate() hands the form to Auth.js signIn().
 *   A wrong email or password throws an AuthError, which we
 *   turn into a friendly message. signOutAction() clears the
 *   session and goes back to the home page.
 * WHY WE NEED IT: The W05 assignment needs a login page and a
 *   sign-out button. Kept separate from lib/actions.ts so the
 *   meeting actions stay focused on meetings.
 * LEARNING GAP: A good login also "throws" (it's a redirect),
 *   so we only catch AuthError and re-throw everything else.
 *   Same idea as keeping redirect() outside try...catch in
 *   lib/actions.ts.
 * WHERE THE DATA COMES FROM: The login form's email, password,
 *   and redirectTo boxes (FormData), checked in auth.ts.
 * ========================================================== */
import { AuthError } from 'next-auth';
import { signIn, signOut } from '@/auth';

/* ----------------------------------------------------------
 * authenticate — Server Action for the login form
 * PLAIN ENGLISH: Try to sign in. Good login = go to the page
 *   you wanted. Bad login = send back an error message.
 * LOGIC: signIn('credentials', formData) runs authorize() in
 *   auth.ts. formData also carries redirectTo (where to go next).
 * WHY WE NEED IT: Wired to LoginForm with useActionState.
 * LEARNING GAP: prevState is required by useActionState, even
 *   though we don't use it. The return value is the message.
 * ---------------------------------------------------------- */
export async function authenticate(
  prevState: string | undefined,
  formData: FormData
): Promise<string | undefined> {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === 'CredentialsSignin') {
        return 'Invalid email or password.';
      }
      return 'Something went wrong. Please try again.';
    }
    throw error;
  }
}

/* ----------------------------------------------------------
 * signOutAction — Server Action for the Sign out button
 * PLAIN ENGLISH: Sign out and go to the home page.
 * LOGIC: signOut() deletes the session cookie, then redirects.
 * WHY WE NEED IT: The Header's Sign out button calls this.
 * LEARNING GAP: After sign-out, the create and edit pages send
 *   you back to /login again, which proves the guard works.
 * ---------------------------------------------------------- */
export async function signOutAction(): Promise<void> {
  await signOut({ redirectTo: '/' });
}
