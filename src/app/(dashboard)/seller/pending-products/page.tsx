"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { ApiResponse, Product } from "@/types";

export default function PendingProductsPage() {
  const queryClient = useQueryClient();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["my-products", "pending"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Product[]>>(
        "/product/my-products?status=pending&limit=100",
      );
      return res.data.data || [];
    },
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/product/${id}`),
    onSuccess: () => {
      toast.success("Product deleted");
      queryClient.invalidateQueries({ queryKey: ["my-products", "pending"] });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Pending Product List</h1>
          <p className="text-sm text-gray-500">
            Products awaiting admin approval
          </p>
        </div>
        <Link href="/seller/add-product">
          <Button className="cursor-pointer flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="py-16 flex justify-center">
            <Loader2 className="w-7 h-7 animate-spin text-primary" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-5 py-3 text-left">Product</th>
                  <th className="px-5 py-3 text-left">ID</th>
                  <th className="px-5 py-3 text-left">Price</th>
                  <th className="px-5 py-3 text-left">MOQ</th>
                  <th className="px-5 py-3 text-left">Date</th>
                  <th className="px-5 py-3 text-left">Status</th>
                  <th className="px-5 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-gray-400">
                      No pending products.
                    </td>
                  </tr>
                ) : (
                  products.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-blue-50 shrink-0 flex items-center justify-center text-xs font-bold text-primary/60">
                            {p.thumbnail ? (
                              <Image
                                src={p.thumbnail}
                                alt={p.title}
                                fill
                                className="object-cover"
                              />
                            ) : (
                              p.title.charAt(0).toUpperCase()
                            )}
                          </div>
                          <span className="font-medium text-gray-900 line-clamp-1">
                            {p.title}
                          </span>
                        </div>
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
                      <td className="px-5 py-3.5 text-gray-500">
                        {formatDate(p.createdAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-orange-50 text-orange-600">
                          Pending
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => remove.mutate(p.id)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-50 cursor-pointer"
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
        )}
      </div>
    </div>
  );
}
