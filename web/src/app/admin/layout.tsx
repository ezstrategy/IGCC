import type { Metadata } from "next";

export const metadata: Metadata = { title: "IGCC admin", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-navy-50">{children}</div>;
}
