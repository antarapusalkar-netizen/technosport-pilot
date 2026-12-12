import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "leaflet/dist/leaflet.css";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800", "900"], variable: "--font-montserrat" });
const openSans = Open_Sans({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-opensans" });

export const metadata: Metadata = {
  title: "TechnoSport Women's Pilot Tracker",
  description: "Women's wear first: a 180-day plan, one pilot, one scale-or-stop decision. Student MVP, MESA School of Business.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${openSans.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
