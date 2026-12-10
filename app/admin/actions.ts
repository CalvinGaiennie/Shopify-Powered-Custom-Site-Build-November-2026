"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { SUPABASE_NOT_CONFIGURED_MESSAGE } from "@/lib/admin-data";
import { createClient } from "@/utils/supabase/server";

async function requireUser() {
  const supabase = await createClient();
  if (!supabase) {
    throw new Error(SUPABASE_NOT_CONFIGURED_MESSAGE);
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect("/admin/login");
  }
  return supabase;
}

function revalidateAdmin() {
  try {
    updateTag("msb-admin-content");
  } catch {
    // Some hosts do not support cache tags; path revalidation still refreshes admin UI.
  }
  revalidatePath("/admin/shows");
  revalidatePath("/admin/music");
  revalidatePath("/admin/merch");
  revalidatePath("/admin/newsletter");
  revalidatePath("/");
}

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const next = String(formData.get("next") ?? "/admin/shows");

  const supabase = await createClient();
  if (!supabase) {
    return { error: SUPABASE_NOT_CONFIGURED_MESSAGE };
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: error.message };
  }

  redirect(next.startsWith("/admin") ? next : "/admin/shows");
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function upsertShow(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();
  const payload = {
    title: String(formData.get("title") ?? "").trim(),
    venue: String(formData.get("venue") ?? "").trim(),
    city: String(formData.get("city") ?? "").trim(),
    show_date: String(formData.get("show_date") ?? ""),
    ticket_url: String(formData.get("ticket_url") ?? "").trim() || null,
    sort_order: Number(formData.get("sort_order") ?? 0),
    published: formData.get("published") === "on",
    updated_at: new Date().toISOString(),
  };

  if (id) {
    await supabase.from("admin_shows").update(payload).eq("id", id);
  } else {
    await supabase.from("admin_shows").insert(payload);
  }

  revalidateAdmin();
}

export async function deleteShow(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (id) {
    await supabase.from("admin_shows").delete().eq("id", id);
  }
  revalidateAdmin();
}

export async function upsertMusic(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();
  const payload = {
    title: String(formData.get("title") ?? "").trim(),
    caption: String(formData.get("caption") ?? "").trim() || null,
    embed_path: String(formData.get("embed_path") ?? "").trim() || null,
    link: String(formData.get("link") ?? "").trim() || null,
    height: Number(formData.get("height") ?? 232),
    sort_order: Number(formData.get("sort_order") ?? 0),
    published: formData.get("published") === "on",
    updated_at: new Date().toISOString(),
  };

  if (id) {
    await supabase.from("admin_music").update(payload).eq("id", id);
  } else {
    await supabase.from("admin_music").insert(payload);
  }

  revalidateAdmin();
}

export async function deleteMusic(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (id) {
    await supabase.from("admin_music").delete().eq("id", id);
  }
  revalidateAdmin();
}

export async function upsertMerch(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "").trim();
  const payload = {
    title: String(formData.get("title") ?? "").trim(),
    price_display: String(formData.get("price_display") ?? "").trim(),
    image_url: String(formData.get("image_url") ?? "").trim() || null,
    link: String(formData.get("link") ?? "").trim() || "#merch",
    sort_order: Number(formData.get("sort_order") ?? 0),
    published: formData.get("published") === "on",
    updated_at: new Date().toISOString(),
  };

  if (id) {
    await supabase.from("admin_merch").update(payload).eq("id", id);
  } else {
    await supabase.from("admin_merch").insert(payload);
  }

  revalidateAdmin();
}

export async function deleteMerch(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (id) {
    await supabase.from("admin_merch").delete().eq("id", id);
  }
  revalidateAdmin();
}

export async function deleteSubscriber(formData: FormData) {
  const supabase = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (id) {
    await supabase.from("newsletter_subscribers").delete().eq("id", id);
  }
  revalidateAdmin();
}