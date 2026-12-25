"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ArrowLeft, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { api, getErrorMessage } from "@/lib/axios";
import type { ApiResponse, Category } from "@/types";

export default function AddProductPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    price: "",
    originalPrice: "",
    unit: "Per Box",
    brand: "",
    colors: "",
    quantityKg: "",
    minimalQuantity: "1",
    categoryId: "",
    shortDescription: "",
    description: "",
  });
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [pictures, setPictures] = useState<File[]>([]);
  const [videos, setVideos] = useState<File[]>([]);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Category[]>>("/category?limit=100");
      return res.data.data || [];
    },
  });

  const publish = useMutation({
    mutationFn: async () => {
      const fd = new FormData();
      fd.append("title", form.title);
      fd.append("price", form.price);
      if (form.originalPrice) fd.append("originalPrice", form.originalPrice);
      fd.append("unit", form.unit);
      if (form.brand) fd.append("brand", form.brand);
      if (form.colors) fd.append("colors", form.colors);
      if (form.quantityKg) fd.append("quantityKg", form.quantityKg);
      fd.append("minimalQuantity", form.minimalQuantity || "1");
      fd.append("categoryId", form.categoryId);
      if (form.shortDescription) fd.append("shortDescription", form.shortDescription);
      if (form.description) fd.append("description", form.description);
      if (thumbnail) fd.append("thumbnail", thumbnail);
      pictures.forEach((p) => fd.append("pictures", p));
      videos.forEach((v) => fd.append("videos", v));

      return api.post("/product", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: (res) => {
      toast.success(res.data?.message || "Product submitted for approval!");
      router.push("/seller/pending-products");
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!form.categoryId) {
          toast.error("Please select a category");
          return;
        }
        publish.mutate();
      }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/seller/my-shop"
            className="p-2 rounded-lg bg-white hover:bg-gray-100 border"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Add Product</h1>
            <p className="text-xs text-gray-500">
              Submitted products go to Pending until approved by admin.
            </p>
          </div>
        </div>
        <Button
          type="submit"
          disabled={publish.isPending}
          className="h-11 px-6 cursor-pointer"
        >
          {publish.isPending ? "Publishing..." : "Publish Product"}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Add Title *</label>
            <Input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Organic Cotton Wholesale T-Shirts"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Price ($) *</label>
              <Input
                required
                type="number"
                min={0}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="260"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Original Price ($)</label>
              <Input
                type="number"
                min={0}
                value={form.originalPrice}
                onChange={(e) =>
                  setForm({ ...form, originalPrice: e.target.value })
                }
                placeholder="320"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Unit</label>
              <select
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm"
              >
                <option value="Per Box">Per Box</option>
                <option value="Per Piece">Per Piece</option>
                <option value="Per KG">Per KG</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Quantity (KG / Pack)</label>
              <Input
                type="number"
                min={0}
                value={form.quantityKg}
                onChange={(e) =>
                  setForm({ ...form, quantityKg: e.target.value })
                }
                placeholder="100"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Minimum Quantity (MOQ) *
              </label>
              <Input
                required
                type="number"
                min={1}
                value={form.minimalQuantity}
                onChange={(e) =>
                  setForm({ ...form, minimalQuantity: e.target.value })
                }
                placeholder="5"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Brand</label>
              <Input
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="e.g. Nike / OEM"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Variants / Colors (comma separated)
              </label>
              <Input
                value={form.colors}
                onChange={(e) => setForm({ ...form, colors: e.target.value })}
                placeholder="Black, Navy, White"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Short Summary</label>
            <Input
              value={form.shortDescription}
              onChange={(e) =>
                setForm({ ...form, shortDescription: e.target.value })
              }
              placeholder="Brief highlight shown next to the gallery"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium">Description</label>
            <Textarea
              rows={5}
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Detailed specifications, lead time, packaging details..."
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Category *</label>
              <select
                required
                value={form.categoryId}
                onChange={(e) =>
                  setForm({ ...form, categoryId: e.target.value })
                }
                className="w-full h-10 px-3 rounded-md border border-input bg-white text-sm"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">Thumbnail Image</label>
              <label className="block border-2 border-dashed border-blue-200 rounded-xl p-6 text-center cursor-pointer hover:bg-blue-50/40">
                <Upload className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-700">
                  {thumbnail ? thumbnail.name : "Upload main thumbnail"}
                </p>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                More Pictures (up to 10)
              </label>
              <label className="block border-2 border-dashed border-gray-200 rounded-xl p-5 text-center cursor-pointer hover:bg-gray-50">
                <Upload className="w-5 h-5 text-gray-500 mx-auto mb-1.5" />
                <p className="text-xs font-medium text-gray-700">
                  {pictures.length > 0
                    ? `${pictures.length} image(s) selected`
                    : "Upload gallery photos"}
                </p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) =>
                    setPictures(Array.from(e.target.files || []).slice(0, 10))
                  }
                />
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium">
                Product Videos (up to 3)
              </label>
              <label className="block border-2 border-dashed border-gray-200 rounded-xl p-5 text-center cursor-pointer hover:bg-gray-50">
                <Upload className="w-5 h-5 text-gray-500 mx-auto mb-1.5" />
                <p className="text-xs font-medium text-gray-700">
                  {videos.length > 0
                    ? `${videos.length} video(s) selected`
                    : "Upload showcase video (MP4/WebM)"}
                </p>
                <input
                  type="file"
                  accept="video/*"
                  multiple
                  className="hidden"
                  onChange={(e) =>
                    setVideos(Array.from(e.target.files || []).slice(0, 3))
                  }
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
