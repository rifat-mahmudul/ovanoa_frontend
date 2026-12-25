"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  CheckCircle2,
  Clock,
  Eye,
  MessageCircle,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DualLineChart } from "@/components/shared/line-chart";
import { api, getErrorMessage } from "@/lib/axios";
import { formatDate, getDisplayName } from "@/lib/utils";
import type { ApiResponse } from "@/types";

interface SellerAnalytics {
  seller: { id: string; shopName: string; sellerStatus: string } | null;
  kpis: {
    liveProducts: number;
    pendingProducts: number;
    rejectedProducts: number;
    totalViews: number;
  };
  viewingReport: Array<{ label: string; thisPeriod: number; lastPeriod: number }>;
  recentViewingUsers: Array<{
    id: string;
    createdAt: string;
    product: { id: string; title: string };
    viewer: {
      id: string;
      firstName?: string | null;
      lastName?: string | null;
      email: string;
    };
  }>;
}

export default function SellerDashboardPage() {
  const [period, setPeriod] = useState<"day" | "week" | "month" | "year">("month");
  const router = useRouter();

  const { data } = useQuery({
    queryKey: ["seller-analytics", period],
    queryFn: async () => {
      const res = await api.get<ApiResponse<SellerAnalytics>>(
        `/analytics/seller?period=${period}`,
      );
      return res.data.data;
    },
  });

  const startChat = useMutation({
    mutationFn: ({ targetUserId, productId }: { targetUserId: string; productId: string }) =>
      api.post("/chat/conversations", { targetUserId, productId }),
    onSuccess: (res) => {
      const convId = res.data?.data?.id;
      router.push(
        convId ? `/seller/messages?conversationId=${convId}` : "/seller/messages",
      );
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const kpis = data?.kpis || {
    liveProducts: 0,
    pendingProducts: 0,
    rejectedProducts: 0,
    totalViews: 0,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome! {data?.seller?.shopName || "Seller"}
        </h1>
        <p className="text-sm text-gray-500">Business Overview</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-green-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Total Live Products</p>
            <p className="text-3xl font-bold text-green-600 mt-1">
              {String(kpis.liveProducts).padStart(2, "0")}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-orange-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Total Pending Products</p>
            <p className="text-3xl font-bold text-orange-500 mt-1">
              {String(kpis.pendingProducts).padStart(2, "0")}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-red-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Total Rejected Products</p>
            <p className="text-3xl font-bold text-red-500 mt-1">
              {String(kpis.rejectedProducts).padStart(2, "0")}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-red-50 text-red-500 flex items-center justify-center">
            <XCircle className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-blue-100 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Total Product Views</p>
            <p className="text-3xl font-bold text-primary mt-1">
              {kpis.totalViews}
            </p>
          </div>
          <div className="h-12 w-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Product Viewing Report */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-gray-900">
            Product Viewing Report
          </h2>
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg w-fit">
            {(["day", "week", "month", "year"] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPeriod(p)}
                className={`px-3 py-1 rounded-md text-xs font-semibold capitalize cursor-pointer ${
                  period === p
                    ? "bg-white text-primary shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <DualLineChart
          labels={(data?.viewingReport || []).map((r) => r.label)}
          series={[
            {
              label: "This Period",
              color: "#16a34a",
              values: (data?.viewingReport || []).map((r) => r.thisPeriod),
            },
            {
              label: "Previous Period",
              color: "#0174e3",
              values: (data?.viewingReport || []).map((r) => r.lastPeriod),
            },
          ]}
        />
      </div>

      {/* Recent Viewing Users (Lead-gen Table) */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">
            Recent Viewing Users
          </h2>
          <p className="text-xs text-gray-500">
            Reach out directly to buyers who viewed your products.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
              <tr>
                <th className="px-5 py-3 text-left">Product ID</th>
                <th className="px-5 py-3 text-left">Product Name</th>
                <th className="px-5 py-3 text-left">User Name</th>
                <th className="px-5 py-3 text-left">View Date</th>
                <th className="px-5 py-3 text-left">User Email</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {(!data?.recentViewingUsers ||
                data.recentViewingUsers.length === 0) ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400">
                    No buyer views recorded yet.
                  </td>
                </tr>
              ) : (
                data.recentViewingUsers.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/70">
                    <td className="px-5 py-3.5 font-mono text-xs text-gray-500">
                      {row.product.id.slice(0, 8)}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-gray-900 max-w-[200px] truncate">
                      {row.product.title}
                    </td>
                    <td className="px-5 py-3.5 text-gray-700">
                      {getDisplayName(row.viewer)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">
                      {formatDate(row.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 text-gray-500">
                      {row.viewer.email}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Button
                        size="sm"
                        onClick={() =>
                          startChat.mutate({
                            targetUserId: row.viewer.id,
                            productId: row.product.id,
                          })
                        }
                        className="cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Chat
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
