import React, { Suspense } from "react";
import { Loader2 } from "lucide-react";
import { ChatView } from "@/features/buyer/chat-view";

export default function SellerMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      <ChatView mode="seller" />
    </Suspense>
  );
}
