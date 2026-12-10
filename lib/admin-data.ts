import type { PostgrestError } from "@supabase/supabase-js";

import { createClient, type SupabaseServerClient } from "@/utils/supabase/server";

export const SUPABASE_NOT_CONFIGURED_MESSAGE =
  "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in your site environment (for example Netlify environment variables), then redeploy.";

export type AdminTableLoadResult<T> =
  | { ok: true; rows: T[] }
  | { ok: false; rows: []; errorMessage: string };

type TableQueryResult<T> = {
  data: T[] | null;
  error: PostgrestError | null;
};

export async function loadAdminTableRows<T>(
  runQuery: (supabase: SupabaseServerClient) => PromiseLike<TableQueryResult<T>>,
): Promise<AdminTableLoadResult<T>> {
  const supabase = await createClient();
  if (!supabase) {
    return { ok: false, rows: [], errorMessage: SUPABASE_NOT_CONFIGURED_MESSAGE };
  }

  const { data, error } = await runQuery(supabase);
  if (error) {
    return { ok: false, rows: [], errorMessage: error.message };
  }

  return { ok: true, rows: data ?? [] };
}