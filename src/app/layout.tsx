import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Toaster } from "@/components/ui/toast";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StudioSpace | Creative Studio Marketplace",
  description:
    "Discover, list, and book creative studios and production spaces with StudioSpace.",
};

const themeInitScript = `try{if(localStorage.getItem("theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* theme bootstrap — hydration-এর আগে চলে, তাই raw <script> নয় */}
        <Script
          strategy="beforeInteractive"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: static, non-user theme bootstrap script
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />

        <Suspense fallback={<div className="h-16 border-b border-border" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Footer />
        {/* সব পেজেই toast দেখানো হয় — একটাই জায়গায় mount */}
        <Toaster />
      </body>
    </html>
  );
}
