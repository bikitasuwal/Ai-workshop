import type { Metadata } from "next";
import AdminShell from "@/components/AdminShell";

/** Everything under /admin depends on who is signed in, so it is rendered on request rather than as a static shell. */
export const instant = false;

export const metadata: Metadata = { title: "Admin | Balaju Living Heritage", robots: { index: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
