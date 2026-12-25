"use client";

import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ShieldCheck, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";

interface KycModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sellerId: string;
}

export function KycVerificationModal({
  open,
  onOpenChange,
  sellerId,
}: KycModalProps) {
  const queryClient = useQueryClient();
  const [nidFront, setNidFront] = useState<File | null>(null);
  const [nidBack, setNidBack] = useState<File | null>(null);
  const [tradeLicense, setTradeLicense] = useState<File | null>(null);
  const [shopInfo, setShopInfo] = useState<File | null>(null);

  const submitKyc = useMutation({
    mutationFn: async () => {
      const fd = new FormData();
      if (nidFront) fd.append("nationalId", nidFront);
      if (nidBack) fd.append("nationalId", nidBack);
      if (tradeLicense) fd.append("tradeLicense", tradeLicense);
      if (shopInfo) fd.append("shopInfo", shopInfo);
      return api.patch(`/seller/${sellerId}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    },
    onSuccess: () => {
      toast.success("Verification documents submitted for admin review!");
      queryClient.invalidateQueries({ queryKey: ["my-shop"] });
      onOpenChange(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nidFront || !nidBack || !tradeLicense) {
      toast.error("Please upload NID Front, NID Back, and Trade License.");
      return;
    }
    submitKyc.mutate();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95vw] sm:max-w-[680px] rounded-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-gray-900">
            <ShieldCheck className="w-6 h-6 text-primary" />
            Shop Verification Request
          </DialogTitle>
          <p className="text-sm text-gray-500">
            Our admin will review your documents and approve your Verified Seller badge.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 pt-2">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-gray-800">
              National ID (Front & Back) *
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="border-2 border-dashed border-blue-200 rounded-xl p-5 text-center cursor-pointer hover:bg-blue-50/50 transition-colors">
                <Upload className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-700">
                  {nidFront ? nidFront.name : "Upload NID Front Side"}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">
                  Clear photo, JPG/PNG/PDF
                </p>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setNidFront(e.target.files?.[0] || null)}
                />
              </label>

              <label className="border-2 border-dashed border-blue-200 rounded-xl p-5 text-center cursor-pointer hover:bg-blue-50/50 transition-colors">
                <Upload className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-700">
                  {nidBack ? nidBack.name : "Upload NID Back Side"}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">
                  Clear photo, JPG/PNG/PDF
                </p>
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => setNidBack(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-800">
              Trade License *
            </h3>
            <label className="block border-2 border-dashed border-blue-200 rounded-xl p-5 text-center cursor-pointer hover:bg-blue-50/50 transition-colors">
              <Upload className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium text-gray-700">
                {tradeLicense ? tradeLicense.name : "Upload your valid Trade License"}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Business registration must be clearly readable (JPG/PNG/PDF)
              </p>
              <input
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => setTradeLicense(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-800">
              Additional Shop Info (Optional)
            </h3>
            <label className="block border-2 border-dashed border-gray-200 rounded-xl p-5 text-center cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload className="w-6 h-6 text-gray-500 mx-auto mb-2" />
              <p className="text-xs font-medium text-gray-700">
                {shopInfo ? shopInfo.name : "Upload additional verification document"}
              </p>
              <p className="text-[11px] text-gray-400 mt-1">
                Storefront photo, tax certificate, or utility bill (JPG/PNG/PDF)
              </p>
              <input
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => setShopInfo(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          <Button
            type="submit"
            disabled={submitKyc.isPending}
            className="w-full h-12 rounded-xl text-base font-semibold cursor-pointer"
          >
            {submitKyc.isPending ? "Submitting..." : "Submit Verification Request"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
