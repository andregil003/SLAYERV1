import { BottomNav } from "@/components/BottomNav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen pb-24 bg-[#0a0a0a]">
      {children}
      <BottomNav />
    </div>
  );
}