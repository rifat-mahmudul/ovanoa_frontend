"use client";

import * as React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UserPlus } from "lucide-react";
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

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: FormValues) {
    signupMutation.mutate(values.email, {
      onSuccess: () => {
        onSuccess?.(values.email);
      },
    });
  }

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

                    {signupMutation.isError && (
                      <p className="text-sm text-destructive">
                        {(
                          signupMutation.error as Error & {
                            response?: { data?: { message?: string } };
                          }
                        ).response?.data?.message ||
                          "Something went wrong. Please try again."}
                      </p>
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

        <Button
          type="button"
          variant="outline"
          onClick={() => console.log("Google login")}
          className="w-full h-12 md:h-13 rounded-lg border-border bg-background hover:bg-accent text-sm md:text-base font-medium text-foreground flex items-center justify-center gap-3 shadow-none transition-colors cursor-pointer"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />

            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />

            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />

            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>

          <span>Continue with Google</span>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
