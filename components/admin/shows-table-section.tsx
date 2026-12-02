import { deleteShow } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export async function ShowsTableSection() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("admin_shows")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("show_date", { ascending: true });

  return (
    <ResourceTable
      rows={rows ?? []}
      emptyMessage="No shows yet."
      columns={[
        { header: "DATE", cell: (r) => r.show_date },
        { header: "VENUE", cell: (r) => `${r.venue}${r.city ? `, ${r.city}` : ""}` },
        { header: "PUBLISHED", cell: (r) => (r.published ? "Yes" : "No") },
        {
          header: "",
          cell: (r) => (
            <form action={deleteShow}>
              <input type="hidden" name="id" value={r.id} />
              <button type="submit" className="text-xs text-red-300 hover:underline">
                Delete
              </button>
            </form>
          ),
        },
      ]}
    />
  );
}