"use client";

import * as React from "react";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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
import { getErrorMessage } from "@/lib/axios";
import { useAuth } from "@/providers/auth-provider";
import {
  useResetPasswordMutation,
  useSetPasswordMutation,
} from "./auth.mutation";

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
  email: string;
  setupToken: string;
  purpose?: "signup" | "forgot";
  onSuccess?: () => void;
}

export function CreatePasswordModal({
  open,
  onOpenChange,
  email,
  setupToken,
  purpose = "signup",
  onSuccess,
}: CreatePasswordModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { setAuthSession } = useAuth();

  const setPasswordMutation = useSetPasswordMutation();
  const resetPasswordMutation = useResetPasswordMutation();
  const isPending =
    setPasswordMutation.isPending || resetPasswordMutation.isPending;

  const { control, handleSubmit, reset } = useForm<CreatePasswordValues>({
    resolver: zodResolver(createPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  function onSubmit(values: CreatePasswordValues) {
    if (purpose === "forgot") {
      resetPasswordMutation.mutate(
        { email, newPassword: values.password, setupToken },
        {
          onSuccess: (res) => {
            toast.success(res.message || "Password reset successfully!");
            reset();
            onSuccess?.();
          },
          onError: (err) => toast.error(getErrorMessage(err)),
        },
      );
      return;
    }

    setPasswordMutation.mutate(
      { email, password: values.password, setupToken },
      {
        onSuccess: (res) => {
          setAuthSession(res.data.accessToken, res.data.user);
          toast.success(res.message || "Password set successfully!");
          reset();
          onSuccess?.();
        },
        onError: (err) => toast.error(getErrorMessage(err)),
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[94vw] sm:max-w-[540px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        <DialogHeader className="pt-1 pb-1 space-y-2">
          <DialogTitle className="text-center text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            {purpose === "forgot" ? "Reset Password" : "Create Password"}
          </DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            Set a strong password (minimum 6 characters).
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-3">
          <FieldSet>
            <FieldGroup className="space-y-4">
              <Controller
                control={control}
                name="password"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel htmlFor="new-password" className="text-sm font-medium">
                      New Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        id="new-password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                        placeholder="Enter your password"
                        className="h-12 rounded-lg pl-4 pr-11 text-sm md:text-base"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                      </button>
                    </div>
                    {fieldState.error && (
                      <FieldError className="text-xs text-destructive">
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
                    <FieldLabel htmlFor="confirm-password" className="text-sm font-medium">
                      Confirm Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        id="confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        {...field}
                        placeholder="Retype your password"
                        className="h-12 rounded-lg pl-4 pr-11 text-sm md:text-base"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((p) => !p)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showConfirmPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                      </button>
                    </div>
                    {fieldState.error && (
                      <FieldError className="text-xs text-destructive">
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />

              <Button
                type="submit"
                disabled={isPending}
                className="w-full h-12 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base cursor-pointer"
              >
                {isPending ? "Saving..." : "Save & Continue"}
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </DialogContent>
    </Dialog>
  );
}
