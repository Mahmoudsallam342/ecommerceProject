import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "swiper/css";
import "swiper/css/pagination";

import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { Toaster } from "@/components/ui/sonner";
import Providers from "@/Providers";
import Footer from "@/components/layout/Footer";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Exclusive | Modern E-Commerce Store",
  description: "Explore exclusive collections with fast delivery and premium quality.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.className} antialiased min-h-screen flex flex-col bg-background text-foreground`}>
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Toaster richColors position="top-center" />
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
