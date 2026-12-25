import { SellerShell } from "@/features/seller/seller-shell";

export default function SellerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SellerShell>{children}</SellerShell>;
}
