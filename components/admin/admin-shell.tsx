import { AdminNav } from "@/components/admin/admin-nav";

type Props = {
  children: React.ReactNode;
};

export function AdminShell({ children }: Props) {
  return (
  <div
      data-admin-shell
      className="min-h-screen bg-msb-brown text-white scheme-dark"
    >
      <AdminNav />
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
    </div>
  );
}