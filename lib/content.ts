import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { cacheTag } from "next/cache";
import { spotifyEmbeds } from "@/data/site";
import { getSupabaseConfig } from "@/lib/env";
import type { MerchProduct } from "@/lib/shopify";

function createPublicClient() {
  const { url, publishableKey, isConfigured } = getSupabaseConfig();
  if (!isConfigured || !url || !publishableKey) {
    return null;
  }
  return createSupabaseClient(url, publishableKey);
}

export type ShowItem = {
  id: string;
  title: string;
  venue: string;
  city: string;
  showDate: string;
  ticketUrl: string | null;
};

export type MusicItem = {
  id: string;
  title: string;
  caption: string;
  embedPath: string;
  height: number;
};

function canUseSupabase() {
  return getSupabaseConfig().isConfigured;
}

export async function getPublishedShows(): Promise<{
  items: ShowItem[];
  source: "database" | "fallback";
}> {
  "use cache";
  cacheTag("msb-admin-content");
  if (!canUseSupabase()) {
    return { items: [], source: "fallback" };
  }

  try {
    const supabase = createPublicClient();
    if (!supabase) {
      return { items: [], source: "fallback" };
    }
    const { data, error } = await supabase
      .from("admin_shows")
      .select("id, title, venue, city, show_date, ticket_url")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .order("show_date", { ascending: true });

    if (error || !data?.length) {
      return { items: [], source: "fallback" };
    }

    return {
      items: data.map((row) => ({
        id: row.id,
        title: row.title,
        venue: row.venue,
        city: row.city,
        showDate: row.show_date as string,
        ticketUrl: row.ticket_url,
      })),
      source: "database",
    };
  } catch {
    return { items: [], source: "fallback" };
  }
}

export async function getPublishedMusic(): Promise<{
  items: MusicItem[];
  source: "database" | "fallback";
}> {
  "use cache";
  cacheTag("msb-admin-content");
  if (!canUseSupabase()) {
    return { items: [], source: "fallback" };
  }

  try {
    const supabase = createPublicClient();
    if (!supabase) {
      return { items: [], source: "fallback" };
    }
    const { data, error } = await supabase
      .from("admin_music")
      .select("id, title, caption, embed_path, height")
      .eq("published", true)
      .order("sort_order", { ascending: true });

    if (error || !data?.length) {
      return { items: [], source: "fallback" };
    }

    const items = data
      .filter((row) => row.embed_path)
      .map((row) => ({
        id: row.id,
        title: row.title,
        caption: row.caption ?? `Listen to “${row.title}” on Spotify!`,
        embedPath: row.embed_path as string,
        height: row.height ?? 232,
      }));

    if (items.length === 0) {
      return { items: [], source: "fallback" };
    }

    return { items, source: "database" };
  } catch {
    return { items: [], source: "fallback" };
  }
}

export function getFallbackMusicEmbeds() {
  return spotifyEmbeds.map((item) => ({
    id: item.embedPath,
    title: item.title,
    caption: item.caption,
    embedPath: item.embedPath,
    height: item.height,
  }));
}

export async function getPublishedMerch(limit = 3): Promise<{
  products: MerchProduct[];
  source: "database" | "none";
}> {
  "use cache";
  cacheTag("msb-admin-content");
  if (!canUseSupabase()) {
    return { products: [], source: "none" };
  }

  try {
    const supabase = createPublicClient();
    if (!supabase) {
      return { products: [], source: "none" };
    }
    const { data, error } = await supabase
      .from("admin_merch")
      .select("id, title, price_display, image_url, link")
      .eq("published", true)
      .order("sort_order", { ascending: true })
      .limit(limit);

    if (error || !data?.length) {
      return { products: [], source: "none" };
    }

    return {
      products: data.map((row) => ({
        id: row.id,
        title: row.title,
        price: row.price_display,
        imageUrl: row.image_url,
        url: row.link,
      })),
      source: "database",
    };
  } catch {
    return { products: [], source: "none" };
  }
}