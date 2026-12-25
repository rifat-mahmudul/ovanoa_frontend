"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/axios";
import { useAuth } from "@/providers/auth-provider";
import { useSetCountryMutation } from "./auth.mutation";

interface Country {
  name: string;
  code: string;
}

const FALLBACK_COUNTRIES: Country[] = [
  { name: "United States", code: "US" },
  { name: "Bangladesh", code: "BD" },
  { name: "United Kingdom", code: "GB" },
  { name: "Canada", code: "CA" },
  { name: "Australia", code: "AU" },
  { name: "India", code: "IN" },
  { name: "Japan", code: "JP" },
  { name: "Germany", code: "DE" },
  { name: "China", code: "CN" },
  { name: "United Arab Emirates", code: "AE" },
];

interface SetCountryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  email: string;
  setupToken?: string;
  onSuccess?: () => void;
}

export function SetCountryModal({
  open,
  onOpenChange,
  email,
  setupToken,
  onSuccess,
}: SetCountryModalProps) {
  const [countries, setCountries] = useState<Country[]>(FALLBACK_COUNTRIES);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [selectedCode, setSelectedCode] = useState("US");
  const [popoverOpen, setPopoverOpen] = useState(false);

  const { refreshUser, setCountryPreference } = useAuth();
  const setCountryMutation = useSetCountryMutation();

  // Lazy-load countries only when modal opens
  useEffect(() => {
    if (!open || loaded) return;
    let active = true;
    async function fetchCountries() {
      try {
        setLoading(true);
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,cca2",
        );
        const data: Array<{ name: { common: string }; cca2: string }> =
          await res.json();
        if (!active) return;
        const sorted = data
          .map((c) => ({ name: c.name.common, code: c.cca2 }))
          .sort((a, b) => a.name.localeCompare(b.name));
        setCountries(sorted);
        setLoaded(true);
      } catch {
        // Keep fallback countries silently
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchCountries();
    return () => {
      active = false;
    };
  }, [open, loaded]);

  const selected =
    countries.find((c) => c.code === selectedCode) || FALLBACK_COUNTRIES[0];

  function handleSave() {
    setCountryMutation.mutate(
      { email, country: selected.name, setupToken },
      {
        onSuccess: async (res) => {
          setCountryPreference(selected.code);
          await refreshUser();
          toast.success(res.message || "Country saved!");
          onOpenChange?.(false);
          onSuccess?.();
        },
        onError: (err) => toast.error(getErrorMessage(err)),
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[94vw] sm:max-w-[520px] rounded-2xl p-6 sm:p-8 bg-background border shadow-2xl">
        <DialogHeader className="space-y-2 text-left">
          <DialogTitle className="text-2xl sm:text-3xl font-bold tracking-tight">
            Set Your Country
          </DialogTitle>
          <p className="text-sm text-muted-foreground">
            Please select your country to view suppliers and products in your region.
          </p>
        </DialogHeader>

        <div className="py-5">
          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger className="flex items-center gap-3 px-4 py-3 rounded-xl border border-input hover:bg-accent/50 transition-colors cursor-pointer w-full justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                  {selected.code}
                </span>
                <span className="font-medium text-foreground">{selected.name}</span>
              </div>
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </PopoverTrigger>
            <PopoverContent align="start" className="w-[320px] p-0">
              <Command>
                <CommandInput placeholder="Search country..." />
                <CommandList className="max-h-[260px]">
                  <CommandEmpty>No country found.</CommandEmpty>
                  <CommandGroup>
                    {countries.map((country) => (
                      <CommandItem
                        key={country.code}
                        value={`${country.name} ${country.code}`}
                        onSelect={() => {
                          setSelectedCode(country.code);
                          setPopoverOpen(false);
                        }}
                        className="flex items-center justify-between cursor-pointer"
                      >
                        <span>
                          {country.name}{" "}
                          <span className="text-xs text-muted-foreground">
                            ({country.code})
                          </span>
                        </span>
                        {selectedCode === country.code && (
                          <Check className="h-4 w-4 text-primary" />
                        )}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex justify-end">
          <Button
            type="button"
            onClick={handleSave}
            disabled={setCountryMutation.isPending}
            className="min-w-[130px] h-11 rounded-lg bg-primary text-primary-foreground cursor-pointer"
          >
            {setCountryMutation.isPending ? "Saving..." : "Save"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
