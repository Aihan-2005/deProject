import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/ThemeProvider";
import ThemeToggle from "@/components/shared/ThemeToggle";
import ThemeWrapper from "@/components/shared/ThemeWrapper";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Next.js Auth Demo",
  description: "Simple client-side auth system with Next.js, Tailwind and shadcn",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${inter.variable} antialiased`}>
        <Providers>
          <ThemeWrapper>
            <header className="w-full flex justify-end p-3">
              <ThemeToggle />
            </header>
          
            <main className="flex-1">{children}</main>
                      </ThemeWrapper>

        </Providers>
      </body>
    </html>
  );
}
