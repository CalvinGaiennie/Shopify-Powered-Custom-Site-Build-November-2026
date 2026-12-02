import { deleteShow, upsertShow } from "@/app/admin/actions";
import { ResourceTable } from "@/components/admin/resource-table";
import { createClient } from "@/utils/supabase/server";

export default async function AdminShowsPage() {
  const supabase = await createClient();
  const { data: rows } = await supabase
    .from("admin_shows")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("show_date", { ascending: true });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-xl tracking-[0.15em]">SHOWS</h1>
        <p className="mt-1 text-sm text-white/60">
          Published rows appear on the homepage shows section.
        </p>
      </div>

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

      <section className="space-y-4 border border-white/15 p-4">
        <h2 className="font-display text-sm tracking-[0.18em]">ADD / EDIT SHOW</h2>
        <form action={upsertShow} className="grid gap-3 sm:grid-cols-2">
          <input type="hidden" name="id" value="" />
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs text-white/60">Title (optional)</span>
            <input name="title" className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">Venue</span>
            <input name="venue" required className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">City</span>
            <input name="city" className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">Show date</span>
            <input name="show_date" type="date" required className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
          </label>
          <label className="space-y-1">
            <span className="text-xs text-white/60">Ticket URL</span>
            <input name="ticket_url" type="url" className="w-full border border-white/25 bg-transparent px-2 py-1.5" />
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
              SAVE SHOW
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}