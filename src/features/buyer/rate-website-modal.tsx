"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";

interface RateWebsiteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function RateWebsiteModal({
  open,
  onOpenChange,
}: RateWebsiteModalProps) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const submitRating = useMutation({
    mutationFn: () => api.post("/rating", { rating, comment }),
    onSuccess: (res) => {
      toast.success(res.data?.message || "Thank you for your feedback!");
      setComment("");
      onOpenChange(false);
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[94vw] sm:max-w-[460px] rounded-2xl p-6 sm:p-8">
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-center text-2xl font-bold text-gray-900">
            Rate the website!
          </DialogTitle>
          <p className="text-center text-sm text-gray-500">
            How is your experience chatting with suppliers on Ovanoa?
          </p>
        </DialogHeader>

        <div className="space-y-5 pt-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 block text-center">
              Your Rating
            </label>
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 cursor-pointer transition-transform hover:scale-110"
                >
                  <Star
                    className={`w-8 h-8 ${
                      star <= rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              Share your feedback
            </label>
            <Textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Say something about the website..."
              rows={4}
              className="rounded-xl"
            />
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1 h-11 rounded-xl cursor-pointer"
            >
              Later
            </Button>
            <Button
              type="button"
              disabled={submitRating.isPending}
              onClick={() => submitRating.mutate()}
              className="flex-1 h-11 rounded-xl cursor-pointer"
            >
              {submitRating.isPending ? "Submitting..." : "Submit"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
