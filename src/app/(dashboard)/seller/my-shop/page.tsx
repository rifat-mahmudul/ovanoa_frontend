"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Loader2,
  Plus,
  Store,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";
import { formatCurrency, formatDate } from "@/lib/utils";
import { KycVerificationModal } from "@/features/seller/kyc-modal";
import type { ApiResponse, SellerSummary } from "@/types";

export default function MyShopPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [kycOpen, setKycOpen] = useState(false);

  const { data: shop, isLoading } = useQuery({
    queryKey: ["my-shop"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<SellerSummary>>("/seller/my-shop");
      return res.data.data;
    },
  });

  const deleteProduct = useMutation({
    mutationFn: (id: string) => api.delete(`/product/${id}`),
    onSuccess: () => {
      toast.success("Product deleted");
      queryClient.invalidateQueries({ queryKey: ["my-shop"] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const handleExportCsv = () => {
    const rows = shop?.product || [];
    if (rows.length === 0) return toast.info("No products to export");
    const header = ["ID", "Title", "Price", "MOQ", "Status", "Created"];
    const csv = [
      header.join(","),
      ...rows.map((p) =>
        [
          p.id,
          `"${p.title.replace(/"/g, '""')}"`,
          p.price,
          p.minimalQuantity ?? 1,
          p.status,
          formatDate(p.createdAt),
        ].join(","),
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${shop?.shopName || "shop"}-products.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) {
    return (
      <div className="py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="bg-white rounded-2xl p-12 text-center space-y-4">
        <Store className="w-12 h-12 text-primary mx-auto" />
        <h2 className="text-xl font-bold">You haven&apos;t created a shop yet</h2>
        <Link href="/profile?becomeSeller=1">
          <Button className="cursor-pointer">Create Shop</Button>
        </Link>
      </div>
    );
  }

  const isVerified = shop.sellerStatus === "approved";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-gray-900">My Shop</h1>
        <div className="flex items-center gap-2.5">
          <Link href="/">
            <Button variant="outline" className="bg-white cursor-pointer">
              Switch to Buyer
            </Button>
          </Link>
          <Link href="/seller/add-product">
            <Button className="cursor-pointer flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Add Product
            </Button>
          </Link>
        </div>
      </div>

      {/* Verification Alert Banner */}
      {!isVerified && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-amber-900">
                Shop verification required
              </h3>
              <p className="text-xs text-amber-800 mt-0.5">
                Our admin will review each of your documents, and once everything
                is approved, your shop will earn the Verified badge.
              </p>
            </div>
          </div>
          <Button
            onClick={() => setKycOpen(true)}
            className="shrink-0 cursor-pointer"
          >
            Verify Now
          </Button>
        </div>
      )}

      {/* Shop Profile Card */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="relative w-full h-44 sm:h-52 rounded-xl overflow-hidden bg-[#B9D5F1]">
          {shop.shopCoverPhoto && (
            <Image
              src={shop.shopCoverPhoto}
              alt={shop.shopName}
              fill
              className="object-cover"
            />
          )}
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 px-4 -mt-12 relative">
          <div className="flex items-end gap-4">
            <div className="relative h-24 w-24 rounded-full bg-primary border-4 border-white shadow-sm overflow-hidden flex items-center justify-center text-white text-2xl font-bold">
              {shop.shopPhoto ? (
                <Image
                  src={shop.shopPhoto}
                  alt={shop.shopName}
                  fill
                  className="object-cover"
                />
              ) : (
                shop.shopName.charAt(0).toUpperCase()
              )}
            </div>
            <div className="pb-1">
              <h2 className="text-xl font-bold text-gray-900">
                {shop.shopName}
              </h2>
              {isVerified ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-blue-50 px-2.5 py-0.5 rounded-full mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              ) : (
                <span className="inline-flex items-center text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full mt-1">
                  {shop.sellerStatus === "rejected"
                    ? "Verification Rejected"
                    : "Verification Required"}
                </span>
              )}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setKycOpen(true)}
            className="cursor-pointer"
          >
            {isVerified ? "Update KYC Docs" : "Upload KYC Docs"}
          </Button>
        </div>

        <div className="mt-6 pt-5 border-t border-gray-100">
          <h3 className="text-sm font-semibold text-gray-800 mb-2">About Shop</h3>
          <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line bg-[#f3f9ff] rounded-xl p-4 border border-blue-100">
            {shop.discription || "No description provided."}
          </p>
        </div>
      </div>

      {/* My Products Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b flex items-center justify-between gap-3">
          <h3 className="font-bold text-gray-900">
            My Products ({shop.product?.length || 0})
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportCsv}
            className="cursor-pointer flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Export List
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3 text-left">Product Name</th>
                <th className="px-5 py-3 text-left">ID</th>
                <th className="px-5 py-3 text-left">Price</th>
                <th className="px-5 py-3 text-left">MOQ</th>
                <th className="px-5 py-3 text-left">Status</th>
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(!shop.product || shop.product.length === 0) ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-gray-400">
                    No products uploaded yet.
                  </td>
                </tr>
              ) : (
                shop.product.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3.5 font-medium text-gray-900 max-w-[220px] truncate">
                      {p.title}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-gray-500">
                      {p.id.slice(0, 8)}
                    </td>
                    <td className="px-5 py-3.5 font-semibold text-primary">
                      {formatCurrency(p.price)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">
                      {p.minimalQuantity ?? 1}
                    </td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${
                          p.status === "approved"
                            ? "bg-green-50 text-green-700"
                            : p.status === "rejected"
                              ? "bg-red-50 text-red-600"
                              : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">
                      {formatDate(p.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => deleteProduct.mutate(p.id)}
                        className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <KycVerificationModal
        open={kycOpen}
        onOpenChange={setKycOpen}
        sellerId={shop.id}
      />
    </div>
  );
}
