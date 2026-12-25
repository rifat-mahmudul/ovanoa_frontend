"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { KeyRound } from "lucide-react";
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
import { useForgetPasswordMutation } from "./auth.mutation";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

type FormValues = z.infer<typeof formSchema>;

interface ForgetPasswordModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onLoginClick?: () => void;
  onSuccess?: (email: string) => void;
}

export function ForgetPasswordModal({
  open,
  onOpenChange,
  onLoginClick,
  onSuccess,
}: ForgetPasswordModalProps) {
  const forgetMutation = useForgetPasswordMutation();

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = (values: FormValues) => {
    forgetMutation.mutate(values.email, {
      onSuccess: (data) => {
        toast.success(data.message || "OTP sent to your email");
        onSuccess?.(values.email);
      },
      onError: (error) => {
        toast.error(getErrorMessage(error));
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[94vw] sm:max-w-[540px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        <DialogHeader className="pt-1 pb-1">
          <DialogTitle className="text-center text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Forgot Password
          </DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            Enter your account email and we&apos;ll send a 6-digit verification code.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
          <FieldSet>
            <FieldGroup className="space-y-4">
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel htmlFor="forgot-email" className="text-sm font-medium">
                      Email
                    </FieldLabel>
                    <Input
                      id="forgot-email"
                      type="email"
                      {...field}
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email"
                      className="h-12 rounded-lg px-4 text-sm md:text-base"
                    />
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
                disabled={forgetMutation.isPending}
                className="w-full h-12 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <KeyRound className="h-4 w-4" />
                <span>{forgetMutation.isPending ? "Sending..." : "Send OTP"}</span>
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>

        <div className="text-center text-sm text-muted-foreground">
          Remembered your password?{" "}
          <button
            type="button"
            onClick={onLoginClick}
            className="font-semibold text-foreground hover:underline cursor-pointer"
          >
            Log In
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
