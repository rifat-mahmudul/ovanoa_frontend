"use client";

import * as React from "react";

import { useForm, Controller } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import * as z from "zod";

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

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { Button } from "@/components/ui/button";

import { useVerifySignupMutation } from "./auth.mutation";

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
  trigger?: React.ReactNode;
  email: string;
  onResendOtp?: () => void;
  onSuccess?: () => void;
}

export function OtpModal({
  open,
  onOpenChange,
  trigger,
  email,
  onResendOtp,
  onSuccess,
}: OtpModalProps) {
  const verifySignupMutation = useVerifySignupMutation();

  const { control, handleSubmit } = useForm<OtpValues>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      pin: "",
    },
  });

  function onSubmit(values: OtpValues) {
    verifySignupMutation.mutate(
      {
        email,
        otp: values.pin,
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
                : "Invalid or expired OTP. Please try again.",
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
            OTP Verification
          </DialogTitle>

          <p className="text-center text-sm md:text-base text-muted-foreground max-w-sm sm:max-w-md mx-auto leading-relaxed">
            Please enter the 6-digit code sent to your email to continue.
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pt-3">
          <FieldSet>
            <FieldGroup className="space-y-4 md:space-y-5">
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
                      className="text-sm md:text-base font-medium text-foreground justify-center"
                    >
                      Enter code
                    </FieldLabel>

                    <div className="flex flex-col items-end gap-2 w-full max-w-[340px] sm:max-w-[390px] md:max-w-[420px]">
                      <InputOTP
                        id="otp-pin"
                        maxLength={6}
                        value={field.value}
                        onChange={field.onChange}
                        aria-invalid={fieldState.invalid}
                        containerClassName="w-full flex justify-between gap-1.5 sm:gap-2.5"
                      >
                        <InputOTPGroup className="w-full flex justify-between gap-2 sm:gap-3">
                          {[0, 1, 2, 3, 4, 5].map((index) => (
                            <InputOTPSlot
                              key={index}
                              index={index}
                              className="h-12 w-11 sm:h-14 sm:w-13 md:h-15 md:w-14 text-base sm:text-lg md:text-xl font-medium rounded-xl border border-input shadow-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-center"
                            />
                          ))}
                        </InputOTPGroup>
                      </InputOTP>

                      <button
                        type="button"
                        onClick={onResendOtp}
                        className="text-xs sm:text-sm font-semibold text-primary hover:text-primary/90 hover:underline pt-1 transition-colors cursor-pointer"
                      >
                        Resend OTP
                      </button>
                    </div>

                    {fieldState.error && (
                      <FieldError className="text-xs md:text-sm text-destructive text-center">
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />

              <Button
                type="submit"
                disabled={verifySignupMutation.isPending}
                className="w-full h-12 md:h-13 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center shadow-none transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {verifySignupMutation.isPending
                  ? "Verifying..."
                  : "Verify Account"}
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>
      </DialogContent>
    </Dialog>
  );
}
