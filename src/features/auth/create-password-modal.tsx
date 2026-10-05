"use client";

import * as React from "react";
import { useState } from "react";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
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
  FieldSet,
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import { useSetPasswordMutation } from "./auth.mutation";

const createPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters long." }),

    confirmPassword: z
      .string()
      .min(1, { message: "Please retype your password." }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

type CreatePasswordValues = z.infer<typeof createPasswordSchema>;

interface CreatePasswordModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  email: string;
  onSuccess?: () => void;
}

export function CreatePasswordModal({
  open,
  onOpenChange,
  trigger,
  email,
  onSuccess,
}: CreatePasswordModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const setPasswordMutation = useSetPasswordMutation();

  const { control, handleSubmit } = useForm<CreatePasswordValues>({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: CreatePasswordValues) {
    setPasswordMutation.mutate(
      {
        email,
        password: values.password,
      },
      {
        onSuccess: (data) => {
          toast.success(data.message);
          onSuccess?.();
        },

        onError: (error) => {
          if (axios.isAxiosError(error)) {
            const message = error.response?.data?.message;

            toast.error(
              typeof message === "string"
                ? message
                : "Something went wrong. Please try again.",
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
        <DialogHeader className="pt-1 pb-1 space-y-3">
          <DialogTitle className="text-center text-2xl sm:text-3xl md:text-[32px] font-semibold tracking-tight text-foreground">
            Create Password
          </DialogTitle>

          <p className="text-center text-sm md:text-base text-muted-foreground max-w-sm sm:max-w-md mx-auto leading-relaxed">
            Set a strong password for your account. It must be at least 6
            characters long.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-3">
          <FieldSet>
            <FieldGroup className="space-y-4 md:space-y-5">
              <Controller
                control={control}
                name="password"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel
                      htmlFor="new-password"
                      className="text-sm md:text-base font-medium text-foreground/90"
                    >
                      Create Password
                    </FieldLabel>

                    <div className="relative">
                      <Input
                        id="new-password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        className="h-12 md:h-13 rounded-lg border-input pl-4 pr-11 text-sm md:text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none transition-colors cursor-pointer"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <Eye className="h-5 w-5" />
                        ) : (
                          <EyeOff className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    {fieldState.error && (
                      <FieldError className="text-xs md:text-sm text-destructive">
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />

              <Controller
                control={control}
                name="confirmPassword"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel
                      htmlFor="confirm-password"
                      className="text-sm md:text-base font-medium text-foreground/90"
                    >
                      Confirm New Password
                    </FieldLabel>

                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        {...field}
                        aria-invalid={fieldState.invalid}
                        placeholder="Retype your password"
                        className="h-12 md:h-13 rounded-lg border-input pl-4 pr-11 text-sm md:text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                      />

                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none transition-colors cursor-pointer"
                        aria-label={
                          showConfirmPassword
                            ? "Hide password"
                            : "Show password"
                        }
                      >
                        {showConfirmPassword ? (
                          <Eye className="h-5 w-5" />
                        ) : (
                          <EyeOff className="h-5 w-5" />
                        )}
                      </button>
                    </div>

                    {fieldState.error && (
                      <FieldError className="text-xs md:text-sm text-destructive">
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />

              <Button
                type="submit"
                disabled={setPasswordMutation.isPending}
                className="w-full h-12 md:h-13 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center shadow-none transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {setPasswordMutation.isPending
                  ? "Saving..."
                  : "Save & Continue"}
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </DialogContent>
    </Dialog>
  );
}
