import type { Metadata, Viewport } from "next";
import { Inter, Noto_Serif_Bengali, Outfit } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";
import { MainLayoutWrapper } from "@/components/layout/MainLayoutWrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const notoBengali = Noto_Serif_Bengali({
  variable: "--font-noto-serif-bengali",
  subsets: ["bengali"],
  weight: ["400", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Protidin Shokal | প্রতিদিন সকাল",
  description: "বাংলাদেশের সবচেয়ে আধুনিক এবং দ্রুততম নিউজ পোর্টাল।",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Protidin Shokal",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} ${notoBengali.variable} font-sans antialiased bg-white  text-black  transition-colors duration-300`}
      >
        <Providers>
          <MainLayoutWrapper>{children}</MainLayoutWrapper>
        </Providers>
      </body>
    </html>
  );
}
