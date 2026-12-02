import { deleteSubscriber } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export default async function AdminNewsletterPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("newsletter_subscribers")
    .select("id, email, subscribed_at")
    .order("subscribed_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-xl tracking-[0.15em]">NEWSLETTER</h1>
        <p className="mt-1 text-sm text-white/60">
          Read-only list of emails stored in Supabase. Public signup still uses Mailchimp when configured.
        </p>
      </div>

      <ResourceTable
        rows={rows ?? []}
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