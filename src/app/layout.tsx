import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import QueryProvider from "@/providers/query-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("antialiased bg-[#f6f8fb]", inter.className)}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
