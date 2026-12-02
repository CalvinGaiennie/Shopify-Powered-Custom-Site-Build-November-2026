import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";

type Props = {
  searchParams: Promise<{ next?: string }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const nextPath = params.next?.startsWith("/admin") ? params.next : "/admin/shows";

  return (
    <div
      data-admin-login
      className="admin-login flex min-h-screen flex-col items-center justify-center bg-msb-brown px-4 text-white"
    >
      <div className="w-full max-w-md space-y-8 text-center">
        <h1 className="font-display text-lg tracking-[0.2em]">MSB ADMIN</h1>
        <LoginForm nextPath={nextPath} />
        <Link
          href="/"
          className="inline-block font-display text-xs tracking-[0.2em] text-white/60 hover:text-white"
        >
          ← BACK TO SITE
        </Link>
      </div>
    </div>
  );
}