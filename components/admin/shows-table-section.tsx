import { deleteShow } from "@/app/admin/actions";
import { AdminErrorBanner } from "@/components/admin/admin-error-banner";
import { ResourceTable } from "@/components/admin/resource-table";
import { loadAdminTableRows } from "@/lib/admin-data";

type ShowRow = {
  id: string;
  show_date: string;
  venue: string;
  city: string | null;
  published: boolean;
};

export async function ShowsTableSection() {
  const result = await loadAdminTableRows<ShowRow>((supabase) =>
    supabase
      .from("admin_shows")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("show_date", { ascending: true }),
  );

  return (
    <div className="space-y-3">
      {!result.ok ? <AdminErrorBanner message={result.errorMessage} /> : null}
      <ResourceTable
        rows={result.rows}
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
    </div>
  );
}