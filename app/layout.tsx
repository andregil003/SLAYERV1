import type { Metadata } from "next";
import { AuthProvider } from "@/modules/auth/AuthProvider";
import "./globals.css";

// Usamos fuente por defecto del sistema para evitar bloqueos de red
const inter = { className: "font-sans" };

export const metadata: Metadata = {
  title: "SLAYER",
  description: "Forge your daily grind.",
  manifest: "/manifest.json", 
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      {/* El suppressHydrationWarning evita que las extensiones de Chrome rompan los botones */}
      <body suppressHydrationWarning className={`${inter.className} bg-[#0a0a0a] text-[#f0f0f0] min-h-screen antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}