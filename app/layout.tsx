import type { Metadata, Viewport } from "next";
import "./globals.css";
import { HeaderNavigation } from "@/components/organisms/HeaderNavigation";
import { Footer } from "@/components/organisms/Footer";

export const metadata: Metadata = {
  title: { default: "Dalan Pangasinan · Heritage Line Map", template: "%s · Dalan Pangasinan" },
  description:
    "Eleven Pangasinan heritage stops on three lines, from Cape Bolinao Lighthouse and the Hundred Islands to the Manaoag Basilica and Urdaneta.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#15171C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <HeaderNavigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
