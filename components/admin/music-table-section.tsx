import { deleteMusic } from "@/app/admin/actions";
import { AdminErrorBanner } from "@/components/admin/admin-error-banner";
import { ResourceTable } from "@/components/admin/resource-table";
import { loadAdminTableRows } from "@/lib/admin-data";

type MusicRow = {
  id: string;
  title: string;
  embed_path: string | null;
  published: boolean;
};

export async function MusicTableSection() {
  const result = await loadAdminTableRows<MusicRow>((supabase) =>
    supabase.from("admin_music").select("*").order("sort_order", { ascending: true }),
  );

  return (
    <div className="space-y-3">
      {!result.ok ? <AdminErrorBanner message={result.errorMessage} /> : null}
      <ResourceTable
        rows={result.rows}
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
    </div>
  );
}