import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--f-serif" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-sans" });
export const metadata: Metadata = {
  metadataBase: new URL("https://mahmud-hasan-buft-portfolio.vercel.app"),
  title: "Md Mahmud Hasan Bhuiyan | Apparel Merchandising",
};
export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (<html lang="en" className={`${serif.variable} ${sans.variable}`}><body className="bg-paper font-sans text-ink antialiased">{children}</body></html>);
}
