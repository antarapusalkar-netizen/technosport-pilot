import type { Metadata, Viewport } from "next";
import { Caveat, Nunito } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800", "900"], variable: "--font-nunito" });
const caveat = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-caveat" });

export const metadata: Metadata = {
  title: "TechnoSport Women's Pilot Tracker",
  description: "Women's wear first: a 180-day plan, one pilot, one scale-or-stop decision. Student MVP, MESA School of Business.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${caveat.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
