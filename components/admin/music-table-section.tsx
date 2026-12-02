import { deleteMusic } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export async function MusicTableSection() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("admin_music")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <ResourceTable
      rows={rows ?? []}
      emptyMessage="No music items yet."
      columns={[
        { header: "TITLE", cell: (r) => r.title },
        { header: "EMBED", cell: (r) => r.embed_path ?? "—" },
        { header: "PUBLISHED", cell: (r) => (r.published ? "Yes" : "No") },
        {
          header: "",
          cell: (r) => (
            <form action={deleteMusic}>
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