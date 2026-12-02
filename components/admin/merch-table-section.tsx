import { deleteMerch } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export async function MerchTableSection() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("admin_merch")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <ResourceTable
      rows={rows ?? []}
      emptyMessage="No merch items yet."
      columns={[
        { header: "TITLE", cell: (r) => r.title },
        { header: "PRICE", cell: (r) => r.price_display },
        { header: "PUBLISHED", cell: (r) => (r.published ? "Yes" : "No") },
        {
          header: "",
          cell: (r) => (
            <form action={deleteMerch}>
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