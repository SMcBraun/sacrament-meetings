/* ==========================================================
 * components/LoginForm.tsx — The email + password form
 * ----------------------------------------------------------
 * PLAIN ENGLISH: The sign-in boxes and button. Shows an error
 *   message if the login is wrong. Has an "eye" button so the
 *   user can see the password they typed and catch typos.
 * LOGIC: useActionState connects the form to authenticate()
 *   and gives back: the error message, the form action, and
 *   isPending (true while the server is checking). useState
 *   remembers if the password is shown or hidden.
 * WHY WE NEED IT: The W05 assignment needs a login page. The
 *   eye button helps users tell a typo from a real problem.
 * LEARNING GAP: 'use client' is needed because useActionState
 *   and useState are React hooks, and hooks only run in the
 *   browser. The hidden redirectTo box remembers where to go
 *   after login.
 * WHERE THE DATA COMES FROM: What the user types, plus the
 *   callbackUrl handed in by app/login/page.tsx.
 * ========================================================== */
'use client';

import { useActionState, useState } from 'react';
import { authenticate } from '@/lib/auth-actions';

export default function LoginForm({ callbackUrl }: { callbackUrl: string }) {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  /* --------------------------------------------------------
   * showPassword — the show/hide "light switch"
   * PLAIN ENGLISH: false = dots, true = readable letters.
   * LOGIC: Clicking the eye flips the value. The password box
   *   uses type="text" when shown and type="password" when hidden.
   * WHY WE NEED IT: Lets the user check for typos before signing in.
   * LEARNING GAP: The eye button is type="button" so clicking
   *   it does NOT submit the form. A plain <button> inside a
   *   form is a submit button by default.
   * -------------------------------------------------------- */
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="email" className="block font-semibold">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
        />
      </div>

      <div>
        <label htmlFor="password" className="block font-semibold">
          Password
        </label>
        <div className="relative mt-1">
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            required
            className="w-full rounded-md border border-gray-300 py-2 pl-3 pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => current === false)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-600 hover:text-navy"
          >
            {showPassword ? (
              /* Eye with a slash = "click to hide" */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                <path d="M9.9 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2" />
                <path d="M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6" />
              </svg>
            ) : (
              /* Open eye = "click to show" */
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <input type="hidden" name="redirectTo" value={callbackUrl} />

      <button
        type="submit"
        disabled={isPending}
        aria-disabled={isPending}
        className="w-full rounded-full bg-navy px-4 py-2 font-semibold text-white hover:opacity-90 disabled:opacity-60"
      >
        {isPending ? 'Signing in...' : 'Sign in'}
      </button>

      <div aria-live="polite" aria-atomic="true">
        {errorMessage && (
          <p className="rounded-md bg-red-100 px-3 py-2 text-sm font-semibold text-red-800">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}
