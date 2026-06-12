import { BottomNav } from "@/components/BottomNav";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    // max-w-md mx-auto centra la app en pantallas grandes y le pone un límite de ancho
    <div className="relative min-h-screen pb-24 bg-[#0a0a0a] max-w-md mx-auto border-x border-[#111]">
      {children}
      <BottomNav />
    </div>
  );
}