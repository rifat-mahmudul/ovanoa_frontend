"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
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
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { getErrorMessage } from "@/lib/axios";
import {
  useResendOtpMutation,
  useVerifyForgotOtpMutation,
  useVerifySignupMutation,
} from "./auth.mutation";

const otpSchema = z.object({
  pin: z
    .string()
    .length(6, { message: "Your OTP must be 6 digits." })
    .regex(/^\d+$/, { message: "OTP must contain only digits." }),
});

type OtpValues = z.infer<typeof otpSchema>;

interface OtpModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  email: string;
  purpose?: "signup" | "forgot";
  onSuccess?: (setupToken: string) => void;
}

export function OtpModal({
  open,
  onOpenChange,
  email,
  purpose = "signup",
  onSuccess,
}: OtpModalProps) {
  const verifySignupMutation = useVerifySignupMutation();
  const verifyForgotMutation = useVerifyForgotOtpMutation();
  const resendOtpMutation = useResendOtpMutation();

  const isPending =
    verifySignupMutation.isPending || verifyForgotMutation.isPending;

  const { control, handleSubmit, reset } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: { pin: "" },
  });

  function onSubmit(values: OtpValues) {
    const mutation =
      purpose === "forgot" ? verifyForgotMutation : verifySignupMutation;
    mutation.mutate(
      { email, otp: values.pin },
      {
        onSuccess: (res) => {
          toast.success(res.message || "OTP verified!");
          reset();
          onSuccess?.(res.data.setupToken);
        },
        onError: (error) => {
          toast.error(
            getErrorMessage(error, "Invalid or expired OTP. Please try again."),
          );
        },
      },
    );
  }

  function handleResend() {
    if (!email) return;
    resendOtpMutation.mutate(
      { email, purpose },
      {
        onSuccess: (res) => toast.success(res.message || "OTP resent!"),
        onError: (err) => toast.error(getErrorMessage(err)),
      },
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[94vw] sm:max-w-[540px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        <DialogHeader className="pt-1 pb-1 space-y-2">
          <DialogTitle className="text-center text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            OTP Verification
          </DialogTitle>
          <p className="text-center text-sm text-muted-foreground max-w-md mx-auto">
            Enter the 6-digit verification code sent to{" "}
            <span className="font-medium text-foreground">{email}</span>.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-3">
          <FieldSet>
            <FieldGroup className="space-y-4">
              <Controller
                control={control}
                name="pin"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="flex flex-col items-center justify-center space-y-3"
                  >
                    <FieldLabel
                      htmlFor="otp-pin"
                      className="text-sm font-medium text-foreground justify-center"
                    >
                      Enter code
                    </FieldLabel>

                    <div className="flex flex-col items-end gap-2 w-full max-w-[390px]">
                      <InputOTP
                        id="otp-pin"
                        maxLength={6}
                        value={field.value}
                        onChange={field.onChange}
                        aria-invalid={fieldState.invalid}
                        containerClassName="w-full flex justify-between gap-2"
                      >
                        <InputOTPGroup className="w-full flex justify-between gap-2 sm:gap-3">
                          {[0, 1, 2, 3, 4, 5].map((index) => (
                            <InputOTPSlot
                              key={index}
                              index={index}
                              className="h-12 w-11 sm:h-14 sm:w-13 text-lg font-medium rounded-xl border border-input shadow-none text-center"
                            />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>

                      <button
                        type="button"
                        onClick={handleResend}
                        disabled={resendOtpMutation.isPending}
                        className="text-xs sm:text-sm font-semibold text-primary hover:underline pt-1 cursor-pointer disabled:opacity-60"
                      >
                        {resendOtpMutation.isPending
                          ? "Sending..."
                          : "Resend OTP"}
                      </button>
                    </div>

                    {fieldState.error && (
                      <FieldError className="text-xs text-destructive text-center">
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
                {isPending ? "Verifying..." : "Verify Code"}
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </DialogContent>
    </Dialog>
  );
}
