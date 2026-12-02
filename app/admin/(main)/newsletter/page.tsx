import { Suspense } from "react";

import { AdminTableSkeleton } from "@/components/admin/admin-table-skeleton";
import { NewsletterTableSection } from "@/components/admin/newsletter-table-section";

export default function AdminNewsletterPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-xl tracking-[0.15em]">NEWSLETTER</h1>
        <p className="mt-1 text-sm text-white/60">
          Read-only list of emails stored in Supabase. Public signup still uses Mailchimp when configured.
        </p>
      </div>

      <Suspense fallback={<AdminTableSkeleton />}>
        <NewsletterTableSection />
      </Suspense>
    </div>
  );
}