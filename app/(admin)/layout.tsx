/* ==========================================================
 * app/(admin)/layout.tsx — Admin section layout
 * ----------------------------------------------------------
 * PLAIN ENGLISH: A wrapper for the pages that create and edit
 *   meetings. Shows a note that this is the bishopric area.
 * LOGIC: (admin) is a "route group." The parentheses keep the
 *   word "admin" OUT of the web address.
 * WHY WE NEED IT: Keeps admin pages separate from member pages.
 *   In W05, proxy.ts makes sure only signed-in users reach
 *   these pages, so this note can say "you are signed in."
 * LEARNING GAP: /meetings/new lives here, but the address is
 *   still /meetings/new (no "/admin"). The real protection is
 *   in proxy.ts and lib/actions.ts, not in this note.
 * ========================================================== */
import type { ReactNode } from 'react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <section>
      <p className="mb-4 rounded-md bg-amber-100 px-4 py-2 text-sm font-semibold text-amber-900">
        Bishopric area: you are signed in and can create and edit meetings.
      </p>
      {children}
    </section>
  );
}
