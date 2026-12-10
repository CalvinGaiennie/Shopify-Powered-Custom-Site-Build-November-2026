import { deleteMerch } from "@/app/admin/actions";
import { AdminErrorBanner } from "@/components/admin/admin-error-banner";
import { ResourceTable } from "@/components/admin/resource-table";
import { loadAdminTableRows } from "@/lib/admin-data";

type MerchRow = {
  id: string;
  title: string;
  price_display: string;
  published: boolean;
};

export async function MerchTableSection() {
  const result = await loadAdminTableRows<MerchRow>((supabase) =>
    supabase.from("admin_merch").select("*").order("sort_order", { ascending: true }),
  );

  return (
    <div className="space-y-3">
      {!result.ok ? <AdminErrorBanner message={result.errorMessage} /> : null}
      <ResourceTable
        rows={result.rows}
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
    </div>
  );
}