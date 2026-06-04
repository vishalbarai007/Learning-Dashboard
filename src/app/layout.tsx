import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { SpeedInsights } from "@vercel/speed-insights/next"


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Edu - Next-Gen Learning Dashboard",
  description: "A high-fidelity student dashboard prototype.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex bg-background text-foreground selection:bg-primary/30">
        <Sidebar />
        <main className="flex-1 lg:pl-60 transition-all duration-300">
          <div className="container mx-auto p-4 md:p-8 pt-20 lg:pt-8 min-h-screen">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
