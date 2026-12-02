import { deleteMerch, upsertMerch } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export default async function AdminMerchPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("admin_merch")
    .select("*")
    .order("sort_order", { ascending: true });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-xl tracking-[0.15em]">MERCH</h1>
        <p className="mt-1 text-sm text-white/60">
          Used on the homepage when Shopify is not configured and published rows exist.
        </p>
      </div>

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

      <section className="space-y-4 border border-white/15 p-4">
        <h2 className="font-display text-sm tracking-[0.18em]">ADD MERCH ITEM</h2>
        <form action={upsertMerch} className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs text-white/60">Title</span>
            <input name="title" required className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">Price (display)</span>
            <input name="price_display" placeholder="$28.00" className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">Link</span>
            <input name="link" type="url" className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs text-white/60">Image URL</span>
            <input name="image_url" type="url" className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">Sort order</span>
            <input name="sort_order" type="number" defaultValue={0} className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="flex items-center gap-2 pt-6">
            <input name="published" type="checkbox" className="size-4" />
            <span className="text-sm">Published</span>
          </label>
          <div className="sm:col-span-2">
            <button type="submit" className="border border-white px-4 py-2 font-display text-xs tracking-[0.18em] hover:bg-white hover:text-msb-brown">
              SAVE MERCH
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}