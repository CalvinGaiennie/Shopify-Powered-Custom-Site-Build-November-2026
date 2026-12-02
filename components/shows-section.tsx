import Link from "next/link";
import { bandsintownUrl } from "@/data/site";
import { getPublishedShows } from "@/lib/content";

function formatShowDate(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export async function ShowsSection() {
  const { items, source } = await getPublishedShows();

  return (
    <section
      id="shows"
      className="bg-msb-brown px-4 py-20 text-center text-white md:py-28"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <h2 className="font-display text-2xl tracking-[0.2em] md:text-[2rem]">MSB SHOWS</h2>

        {source === "database" && items.length > 0 ? (
          <ul className="space-y-4 text-left text-base text-white/90 md:text-lg">
            {items.map((show) => (
              <li
                key={show.id}
                className="flex flex-col gap-1 border border-white/15 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-display text-sm tracking-[0.12em] text-white">
                    {show.title || show.venue}
                  </p>
                  <p className="text-sm text-white/75">
                    {show.venue}
                    {show.city ? ` · ${show.city}` : ""}
                  </p>
                  <p className="text-xs tracking-wide text-white/60">
                    {formatShowDate(show.showDate)}
                  </p>
                </div>
                {show.ticketUrl ? (
                  <Link
                    href={show.ticketUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-block border border-white/50 px-4 py-2 font-display text-[10px] tracking-[0.18em] transition hover:border-white hover:bg-white hover:text-msb-brown sm:mt-0"
                  >
                    TICKETS
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-base text-white/85 md:text-lg">There are no upcoming tour dates.</p>
        )}

        <Link
          href={bandsintownUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-block border border-white px-6 py-2.5 font-display text-xs tracking-[0.2em] transition hover:bg-white hover:text-msb-brown"
        >
          MORE UPCOMING SHOWS
        </Link>
      </div>
    </section>
  );
}