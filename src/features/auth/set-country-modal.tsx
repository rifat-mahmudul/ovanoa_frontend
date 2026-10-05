"use client";

import * as React from "react";

import { useEffect, useState } from "react";

import Image from "next/image";

import { ChevronDown, Check, Loader2 } from "lucide-react";

import axios from "axios";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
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

import { useSetCountryMutation } from "./auth.mutation";

interface Country {
  name: {
    common: string;
  };
  cca2: string;
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
}

interface SetCountryModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  email: string;
  onSuccess?: () => void;
}

export function SetCountryModal({
  open,
  onOpenChange,
  trigger,
  email,
  onSuccess,
}: SetCountryModalProps) {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCode, setSelectedCode] = useState<string>("US");
  const [popoverOpen, setPopoverOpen] = useState<boolean>(false);

  const setCountryMutation = useSetCountryMutation();

  useEffect(() => {
    async function fetchCountries() {
      try {
        setLoading(true);

        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,cca2,flags",
        );

        const data: Country[] = await res.json();

        const sorted = data.sort((a, b) =>
          a.name.common.localeCompare(b.name.common),
        );

        setCountries(sorted);
      } catch (error) {
        console.error("Failed to load countries:", error);
        toast.error("Failed to load countries. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, []);

  const selectedCountry = countries.find(
    (country) => country.cca2 === selectedCode,
  ) || {
    cca2: "US",
    name: {
      common: "United States",
    },
    flags: {
      svg: "https://flagcdn.com/us.svg",
      png: "https://flagcdn.com/w320/us.png",
    },
  };

  function handleSave() {
    setCountryMutation.mutate(
      {
        email,
        country: selectedCountry.name.common,
      },
      {
        onSuccess: (data) => {
          toast.success(data.message);
          onOpenChange?.(false);
          onSuccess?.();
        },

        onError: (error) => {
          if (axios.isAxiosError(error)) {
            const message = error.response?.data?.message;

            toast.error(
              typeof message === "string"
                ? message
                : "Failed to save your country. Please try again.",
            );

            return;
          }

          toast.error("Something went wrong. Please try again.");
        },
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger>{trigger}</DialogTrigger>}

      <DialogContent className="w-[94vw] sm:max-w-[540px] md:max-w-[580px] lg:max-w-[620px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        <DialogHeader className="pt-1 pb-1 space-y-2 text-left">
          <DialogTitle className="text-2xl sm:text-3xl md:text-[32px] font-bold tracking-tight text-foreground">
            Set Your Country
          </DialogTitle>

          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
            Please select your country to view products available in your
            region.
          </p>
        </DialogHeader>

        <div className="pt-4 pb-6 flex items-center">
          <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
            <PopoverTrigger>
              <button
                type="button"
                className="group flex items-center gap-3 p-1 rounded-full hover:bg-accent/50 focus:outline-none transition-colors cursor-pointer"
                aria-label="Select country"
              >
                <div className="relative h-14 w-14 sm:h-16 sm:w-16 md:h-18 md:w-18 overflow-hidden rounded-full border border-border shadow-sm flex items-center justify-center bg-muted shrink-0">
                  {loading ? (
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  ) : (
                    <Image
                      src={
                        selectedCountry.flags.svg ||
                        selectedCountry.flags.png
                      }
                      alt={selectedCountry.name.common}
                      width={1000}
                      height={1000}
                      className="h-full w-full object-cover scale-110"
                    />
                  )}
                </div>

                <div className="flex items-center gap-1.5 pl-1">
                  <span className="text-lg sm:text-xl md:text-2xl font-semibold text-foreground">
                    {selectedCountry.cca2}
                  </span>

                  <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 text-foreground/80 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                </div>
              </button>
            </PopoverTrigger>

            <PopoverContent
              align="start"
              className="w-[300px] sm:w-[350px] p-0 rounded-xl shadow-xl border-border bg-popover"
            >
              <Command>
                <CommandInput placeholder="Search country..." />

                <CommandList className="max-h-[280px]">
                  {loading ? (
                    <div className="flex items-center justify-center py-6 text-sm text-muted-foreground">
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Loading countries...
                    </div>
                  ) : (
                    <>
                      <CommandEmpty>No country found.</CommandEmpty>

                      <CommandGroup>
                        {countries.map((country) => (
                          <CommandItem
                            key={country.cca2}
                            value={`${country.name.common} ${country.cca2}`}
                            onSelect={() => {
                              setSelectedCode(country.cca2);
                              setPopoverOpen(false);
                            }}
                            className="flex items-center justify-between py-2 px-3 cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              <div className="h-6 w-6 rounded-full overflow-hidden shrink-0 border border-border">
                                <Image
                                  src={
                                    country.flags.svg || country.flags.png
                                  }
                                  alt={country.name.common}
                                  width={1000}
                                  height={1000}
                                  className="h-full w-full object-cover"
                                />
                              </div>

                              <span className="text-sm font-medium">
                                {country.name.common}
                              </span>

                              <span className="text-xs text-muted-foreground uppercase">
                                ({country.cca2})
                              </span>
                            </div>

                            {selectedCode === country.cca2 && (
                              <Check className="h-4 w-4 text-primary shrink-0" />
                            )}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <div className="flex justify-end pt-2">
          <Button
            type="button"
            onClick={handleSave}
            disabled={setCountryMutation.isPending || loading}
            className="min-w-[120px] sm:min-w-[140px] h-11 md:h-12 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm md:text-base shadow-none transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            {setCountryMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save"
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
