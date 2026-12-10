import { deleteSubscriber } from "@/app/admin/actions";
import { AdminErrorBanner } from "@/components/admin/admin-error-banner";
import { ResourceTable } from "@/components/admin/resource-table";
import { loadAdminTableRows } from "@/lib/admin-data";

type SubscriberRow = {
  id: string;
  email: string;
  subscribed_at: string;
};

export async function NewsletterTableSection() {
  const result = await loadAdminTableRows<SubscriberRow>((supabase) =>
    supabase
      .from("newsletter_subscribers")
      .select("id, email, subscribed_at")
      .order("subscribed_at", { ascending: false }),
  );

  return (
    <div className="space-y-3">
      {!result.ok ? <AdminErrorBanner message={result.errorMessage} /> : null}
      <ResourceTable
        rows={result.rows}
        emptyMessage="No subscribers in Supabase yet."
        columns={[
          { header: "EMAIL", cell: (r) => r.email },
          {
            header: "SUBSCRIBED",
            cell: (r) =>
              new Date(r.subscribed_at).toLocaleString("en-US", {
                dateStyle: "medium",
                timeStyle: "short",
              }),
          },
          {
            header: "",
            cell: (r) => (
              <form action={deleteSubscriber}>
                <input type="hidden" name="id" value={r.id} />
                <button type="submit" className="text-xs text-red-300 hover:underline">
                  Remove
                </button>
              </form>
            ),
          },
        ]}
      />
    </div>
  );
}