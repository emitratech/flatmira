import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import Sidebar from "./Sidebar";

export const metadata: Metadata = {
  title: "FlatMitra",
  description: "Flat & Building Management SaaS for Multi-Property Indian Owners",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className="antialiased bg-[var(--background)] text-[var(--foreground)] min-h-screen flex">
          <Sidebar />
          <main className="flex-1 max-w-[1200px] w-full mx-auto p-8 overflow-y-auto">
            {children}
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}
