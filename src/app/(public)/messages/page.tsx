"use client";

import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { ChatView } from "@/features/buyer/chat-view";
import { useAuth } from "@/providers/auth-provider";
import { Button } from "@/components/ui/button";

export default function MessagesPage() {
  const { isAuthenticated, loading, openAuthModal } = useAuth();

  if (loading) {
    return (
      <div className="container py-20 flex justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container mt-8">
        <div className="bg-white rounded-2xl p-14 text-center space-y-4 border">
          <h1 className="text-xl font-bold text-gray-900">
            Sign in to chat with suppliers
          </h1>
          <Button onClick={() => openAuthModal("signin")} className="cursor-pointer">
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-6">
      <Suspense
        fallback={
          <div className="py-20 flex justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        }
      >
        <ChatView mode="buyer" />
      </Suspense>
    </div>
  );
}
