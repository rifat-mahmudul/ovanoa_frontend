"use client";

import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { api, getErrorMessage } from "@/lib/axios";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const submit = useMutation({
    mutationFn: () => api.post("/contact", form),
    onSuccess: (res) => {
      toast.success(res.data?.message || "Message sent!");
      setForm({ name: "", email: "", phone: "", message: "" });
    },
    onError: (err) => toast.error(getErrorMessage(err)),
  });

  return (
    <div className="container mt-8 max-w-5xl">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12">
        <div className="md:col-span-5 bg-gradient-to-br from-[#0a4275] to-[#0174e3] text-white p-8 space-y-6">
          <div>
            <h1 className="text-2xl font-bold">Contact Us</h1>
            <p className="text-sm text-blue-100 mt-2 leading-relaxed">
              Need help with an order inquiry, shop verification, or bulk sourcing? Send us a message and we will get back to you.
            </p>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-blue-200" />
              <span>support@ovanoa.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-blue-200" />
              <span>+1 (800) 555-0199</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-blue-200" />
              <span>100 Commerce Blvd, Wilmington, DE 19801</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit.mutate();
          }}
          className="md:col-span-7 p-8 space-y-4"
        >
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Name *</label>
            <Input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your full name"
              className="h-11"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Email *</label>
              <Input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="h-11"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Phone</label>
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="h-11"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Message *</label>
            <Textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="How can we help you?"
            />
          </div>
          <Button
            type="submit"
            disabled={submit.isPending}
            className="w-full h-11 cursor-pointer flex items-center justify-center gap-2"
          >
            <Send className="w-4 h-4" />
            {submit.isPending ? "Sending..." : "Submit"}
          </Button>
        </form>
      </div>
    </div>
  );
}
