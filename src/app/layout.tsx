import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jitendra Kumar | Portfolio",
  description: "Full Stack Developer Portfolio showcasing projects and experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className={`${inter.className} h-full bg-[#050505] text-white antialiased selection:bg-accent-purple/30`}>
        {children}
      </body>
    </html>
  );
}
