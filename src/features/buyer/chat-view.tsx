"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Image as ImageIcon,
  Loader2,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";
import { formatDate, getDisplayName } from "@/lib/utils";
import { useAuth } from "@/providers/auth-provider";
import type { ApiResponse, ChatMessage, Conversation } from "@/types";
import { RateWebsiteModal } from "./rate-website-modal";

interface ChatViewProps {
  mode?: "buyer" | "seller";
}

export function ChatView({ mode = "buyer" }: ChatViewProps) {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();

  const initialConvId = searchParams.get("conversationId");
  const [selectedId, setSelectedId] = useState<string | null>(initialConvId);
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [hasPromptedRating, setHasPromptedRating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: conversations = [], isLoading: loadingConvs } = useQuery({
    queryKey: ["conversations"],
    queryFn: async () => {
      const res = await api.get<ApiResponse<Conversation[]>>(
        "/chat/conversations",
      );
      return res.data.data || [];
    },
    refetchInterval: 8000,
    enabled: !!user,
  });

  useEffect(() => {
    if (initialConvId) setSelectedId(initialConvId);
    else if (!selectedId && conversations.length > 0) {
      setSelectedId(conversations[0].id);
    }
  }, [initialConvId, conversations, selectedId]);

  const { data: messages = [], isLoading: loadingMessages } = useQuery({
    queryKey: ["messages", selectedId],
    queryFn: async () => {
      const res = await api.get<ApiResponse<ChatMessage[]>>(
        `/chat/conversations/${selectedId}/messages`,
      );
      return res.data.data || [];
    },
    refetchInterval: 4000,
    enabled: !!selectedId && !!user,
  });

  useEffect(() => {
    if (!selectedId) return;
    api
      .patch(`/chat/conversations/${selectedId}/read`)
      .then(() =>
        queryClient.invalidateQueries({ queryKey: ["conversations"] }),
      )
      .catch(() => undefined);
  }, [selectedId, messages.length, queryClient]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const sendMutation = useMutation({
    mutationFn: async () => {
      const fd = new FormData();
      if (text.trim()) fd.append("content", text.trim());
      files.forEach((f) => fd.append("attachments", f));
      const res = await api.post(
        `/chat/conversations/${selectedId}/messages`,
        fd,
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      return res.data;
    },
    onSuccess: (res) => {
      setText("");
      setFiles([]);
      queryClient.invalidateQueries({ queryKey: ["messages", selectedId] });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
      if (
        mode === "buyer" &&
        res?.data?.shouldPromptRating &&
        !hasPromptedRating
      ) {
        setHasPromptedRating(true);
        setShowRatingModal(true);
      }
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  const activeConv = conversations.find((c) => c.id === selectedId);
  const getPeer = (c: Conversation) =>
    c.buyerId === user?.id ? c.seller : c.buyer;

  const filteredConvs = conversations.filter((c) => {
    const peer = getPeer(c);
    const label =
      peer.seller?.shopName || getDisplayName(peer) || peer.email || "";
    return label.toLowerCase().includes(search.toLowerCase());
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId || (!text.trim() && files.length === 0)) return;
    sendMutation.mutate();
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12 h-[680px]">
      {/* Conversation List */}
      <aside className="md:col-span-4 border-r border-gray-100 flex flex-col min-h-0">
        <div className="p-4 border-b border-gray-100 space-y-3">
          <h2 className="text-lg font-bold text-gray-900">
            {mode === "seller" ? "Buyer Messages" : "Chat List"}
          </h2>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search message..."
              className="pl-9 h-10 rounded-xl bg-gray-50"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {loadingConvs ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : filteredConvs.length === 0 ? (
            <div className="py-16 px-6 text-center text-sm text-gray-400 space-y-2">
              <MessageCircle className="w-8 h-8 mx-auto text-gray-300" />
              <p>No conversations yet</p>
            </div>
          ) : (
            filteredConvs.map((conv) => {
              const peer = getPeer(conv);
              const title = peer.seller?.shopName || getDisplayName(peer);
              const active = conv.id === selectedId;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedId(conv.id)}
                  className={`w-full text-left px-4 py-3.5 flex items-center gap-3 hover:bg-blue-50/40 cursor-pointer transition-colors ${
                    active ? "bg-blue-50 border-l-4 border-primary" : ""
                  }`}
                >
                  <div className="h-10 w-10 rounded-full bg-primary/15 text-primary font-bold flex items-center justify-center shrink-0 text-sm">
                    {title.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {title}
                      </p>
                      <span className="text-[11px] text-gray-400 shrink-0">
                        {formatDate(conv.lastMessageAt)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-gray-500 truncate">
                        {conv.lastMessage?.content ||
                          (conv.lastMessage?.attachments?.length
                            ? "Image attachment"
                            : conv.product?.title || "Start chatting...")}
                      </p>
                      {conv.unreadCount > 0 && (
                        <span className="inline-flex h-5 min-w-5 px-1.5 rounded-full bg-red-500 text-white text-[10px] font-bold items-center justify-center">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Active Thread */}
      <section className="md:col-span-8 flex flex-col min-h-0 bg-[#f8fbff]">
        {!activeConv ? (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-2 p-8">
            <MessageCircle className="w-12 h-12 text-gray-300" />
            <p className="text-sm font-medium">
              Select a conversation to start chatting
            </p>
          </div>
        ) : (
          <>
            <div className="px-5 py-3.5 bg-white border-b border-gray-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary text-white font-bold flex items-center justify-center text-sm">
                  {(
                    getPeer(activeConv).seller?.shopName ||
                    getDisplayName(getPeer(activeConv))
                  )
                    .charAt(0)
                    .toUpperCase()}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gray-900">
                    {getPeer(activeConv).seller?.shopName ||
                      getDisplayName(getPeer(activeConv))}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {getPeer(activeConv).country || "Global"}
                    {activeConv.product ? ` · ${activeConv.product.title}` : ""}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {loadingMessages ? (
                <div className="py-12 flex justify-center">
                  <Loader2 className="w-6 h-6 animate-spin text-primary" />
                </div>
              ) : messages.length === 0 ? (
                <div className="py-16 text-center text-sm text-gray-400">
                  No messages yet. Say hello to start negotiating!
                </div>
              ) : (
                messages.map((msg) => {
                  const mine = msg.senderId === user?.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${mine ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm space-y-2 ${
                          mine
                            ? "bg-primary text-white rounded-br-sm"
                            : "bg-white text-gray-800 border border-gray-100 rounded-bl-sm"
                        }`}
                      >
                        {msg.attachments?.length > 0 && (
                          <div className="grid grid-cols-2 gap-2">
                            {msg.attachments.map((url, idx) => (
                              <a
                                key={`${url}-${idx}`}
                                href={url}
                                target="_blank"
                                rel="noreferrer"
                                className="relative h-32 w-32 rounded-lg overflow-hidden block"
                              >
                                <Image
                                  src={url}
                                  alt="Attachment"
                                  fill
                                  className="object-cover"
                                />
                              </a>
                            ))}
                          </div>
                        )}
                        {msg.content && (
                          <p className="whitespace-pre-wrap break-words">
                            {msg.content}
                          </p>
                        )}
                        <p
                          className={`text-[10px] ${
                            mine ? "text-blue-100 text-right" : "text-gray-400"
                          }`}
                        >
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {files.length > 0 && (
              <div className="px-4 py-2 bg-white border-t flex items-center gap-2 flex-wrap">
                {files.map((f, i) => (
                  <span
                    key={`${f.name}-${i}`}
                    className="text-xs bg-blue-50 text-primary px-2.5 py-1 rounded-full"
                  >
                    {f.name}
                  </span>
                ))}
                <button
                  type="button"
                  onClick={() => setFiles([])}
                  className="text-xs text-red-500 hover:underline cursor-pointer"
                >
                  Clear
                </button>
              </div>
            )}

            <form
              onSubmit={handleSend}
              className="p-3 sm:p-4 bg-white border-t border-gray-100 flex items-center gap-2.5"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  const selected = Array.from(e.target.files || []).slice(0, 5);
                  setFiles(selected);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
                title="Attach images"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
              <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write something..."
                className="h-11 rounded-xl bg-gray-50 flex-1"
              />
              <Button
                type="submit"
                disabled={sendMutation.isPending}
                className="h-11 px-5 rounded-xl cursor-pointer flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </Button>
            </form>
          </>
        )}
      </section>

      <RateWebsiteModal
        open={showRatingModal}
        onOpenChange={setShowRatingModal}
      />
    </div>
  );
}
