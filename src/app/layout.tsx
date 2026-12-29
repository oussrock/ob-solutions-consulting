import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { LanguageProvider } from "@/context/LanguageContext";

const title = "OB Solutions | AI & Operations Consulting for Small & Mid-Size Businesses";
const description =
  "Practical AI and automation for small and mid-size businesses. Save hours every week, cut errors and grow — with a licensed engineer (OIQ), SAFe 6 & ITIL V4 certified. Montréal, bilingual EN/FR.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ob-solutions-virid.vercel.app"),
  title: { default: title, template: "%s | OB Solutions" },
  description,
  openGraph: { title, description, type: "website", siteName: "OB Solutions", locale: "en_CA", alternateLocale: ["fr_CA"] },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#0F172A" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-slate-900" suppressHydrationWarning>
        <LanguageProvider>
          <ScrollProgress />
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
