"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UserPlus } from "lucide-react";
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
import { useSignupMutation } from "./auth.mutation";
import { GoogleAuthButton } from "./google-auth-button";

const formSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Please enter your email" })
    .email({ message: "Please enter a valid email address" }),
});

type FormValues = z.infer<typeof formSchema>;

interface AuthModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  onLoginClick?: () => void;
  onSuccess?: (email: string) => void;
}

export function SingUpModal({
  open,
  onOpenChange,
  trigger,
  onLoginClick,
  onSuccess,
}: AuthModalProps) {
  const signupMutation = useSignupMutation();

  const { control, handleSubmit } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (values: FormValues) => {
    signupMutation.mutate(values.email, {
      onSuccess: (data) => {
        toast.success(data.message);
        onSuccess?.(values.email);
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
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger>{trigger}</DialogTrigger>}

      <DialogContent className="w-[94vw] sm:max-w-[540px] md:max-w-[580px] lg:max-w-[620px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        <DialogHeader className="pt-1 pb-1">
          <DialogTitle className="text-center text-2xl sm:text-3xl md:text-[32px] font-semibold tracking-tight text-foreground">
            Sign Up
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
          <FieldSet>
            <FieldGroup className="space-y-4 md:space-y-5">
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel
                      htmlFor="identifier"
                      className="text-sm md:text-base font-medium text-foreground/90"
                    >
                      Email
                    </FieldLabel>

                    <Input
                      id="identifier"
                      {...field}
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email"
                      className="h-12 md:h-13 rounded-lg border-input px-4 text-sm md:text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                    />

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
                disabled={signupMutation.isPending}
                className="w-full h-12 md:h-13 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center gap-2 shadow-none transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <UserPlus className="h-4 w-4 stroke-[2.2]" />

                <span>
                  {signupMutation.isPending ? "Sending..." : "Submit"}
                </span>
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>

        <div className="text-center text-sm md:text-base text-muted-foreground -mt-1">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onLoginClick}
            className="font-semibold text-foreground hover:underline cursor-pointer"
          >
            Log In
          </button>
        </div>

        <GoogleAuthButton onSuccess={() => onOpenChange?.(false)} />
      </DialogContent>
    </Dialog>
  );
}
