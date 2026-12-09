import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Geist_Mono } from "next/font/google";
import { AuthCartSyncProvider } from "@/components/providers/AuthCartSyncProvider";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "THREADLY — Contemporary Essentials & Everyday Apparel",
  description:
    "Wear Your Story. Independent clothing label crafting thoughtful wardrobe essentials, natural linens, relaxed knitwear, and everyday tailoring.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F4F1EB] text-[#292929] selection:bg-[#777B5A]/20 selection:text-[#222222]">
        <AuthCartSyncProvider>{children}</AuthCartSyncProvider>
      </body>
    </html>
  );
}
