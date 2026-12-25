import "./globals.css";
import { cn } from "@/lib/utils";
import QueryProvider from "@/providers/query-provider";
import { AuthProvider } from "@/providers/auth-provider";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Ovanoa | Wholesale Marketplace",
  description:
    "Buy directly from trusted wholesale suppliers, compare MOQs, and chat to close deals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={cn("antialiased bg-[#f6f8fb] font-sans")}>
        <QueryProvider>
          <AuthProvider>
            {children}
            <Toaster richColors={true} position="bottom-right" />
          </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
