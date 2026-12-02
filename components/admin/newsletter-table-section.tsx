import { deleteSubscriber } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export async function NewsletterTableSection() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("newsletter_subscribers")
    .select("id, email, subscribed_at")
    .order("subscribed_at", { ascending: false });

  return (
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
  );
}