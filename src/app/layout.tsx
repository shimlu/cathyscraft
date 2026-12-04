import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AtelierProvider } from "@/context/AtelierContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WeaveSpecDrawer } from "@/components/WeaveSpecDrawer";
import { ProjectInquiryDrawer } from "@/components/ProjectInquiryDrawer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Cathy’s Crafts Davao — Bespoke All-Weather Synthetic Rattan Furniture",
  description:
    "Davao City manufacturer and distributor of bespoke, weather-resistant synthetic rattan outdoor furniture for luxury residences, resorts, and hospitality spaces.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EE] text-[#1E1D1A] selection:bg-[#A67C4E]/20 selection:text-[#1E1D1A]">
        <AtelierProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WeaveSpecDrawer />
          <ProjectInquiryDrawer />
        </AtelierProvider>
      </body>
    </html>
  );
}
