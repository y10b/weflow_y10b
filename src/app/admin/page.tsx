import type { Metadata } from "next";
import AdminDashboard from "./AdminDashboard";

export const metadata: Metadata = {
  title: "관리자 대시보드 | WEFLOW",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <section className="bg-[color:var(--muted-soft)] min-h-[calc(100vh-60px)]">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 py-10 md:py-14">
        <AdminDashboard />
      </div>
    </section>
  );
}
