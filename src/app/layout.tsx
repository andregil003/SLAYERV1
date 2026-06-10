import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AuthProvider } from "@/modules/auth/AuthProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SLAYER",
  description: "Forge your daily grind.",
  manifest: "/manifest.json", // Preparado para la PWA
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-[#0a0a0a] text-[#f0f0f0] min-h-screen antialiased`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}