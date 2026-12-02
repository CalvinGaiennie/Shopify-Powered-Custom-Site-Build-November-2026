"use client";

import { useActionState } from "react";
import { signIn } from "@/app/admin/actions";

type Props = {
  nextPath: string;
};

export function LoginForm({ nextPath }: Props) {
  const [state, formAction, pending] = useActionState(
    async (_prev: { error?: string } | null, formData: FormData) => {
      const result = await signIn(formData);
      return result ?? null;
    },
    null,
  );

  return (
    <form action={formAction} className="mx-auto w-full max-w-sm space-y-4">
      <input type="hidden" name="next" value={nextPath} />
      <p className="font-display text-xs tracking-[0.2em] text-white/70">
        Sign in with your Supabase admin account.
      </p>

      <label className="block space-y-1">
        <span className="text-xs tracking-wide text-white/70">Email</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full border border-white/30 bg-msb-brown px-3 py-2 text-white focus:border-white focus:outline-none"
        />
      </label>

      <label className="block space-y-1">
        <span className="text-xs tracking-wide text-white/70">Password</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="w-full border border-white/30 bg-msb-brown px-3 py-2 text-white focus:border-white focus:outline-none"
        />
      </label>

      {state?.error ? (
        <p className="text-sm text-red-300" role="alert">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full border border-white px-4 py-2.5 font-display text-xs tracking-[0.2em] transition hover:bg-white hover:text-msb-brown disabled:opacity-60"
      >
        {pending ? "SIGNING IN…" : "SIGN IN"}
      </button>
    </form>
  );
}