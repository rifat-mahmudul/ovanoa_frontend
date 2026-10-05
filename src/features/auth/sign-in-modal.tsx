"use client";

import * as React from "react";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { LogIn, UserPlus, Eye, EyeOff } from "lucide-react";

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

const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Please enter your email or phone number" }),
  password: z.string().min(1, { message: "Please enter your password" }),
});

type LoginValues = z.infer<typeof loginSchema>;

interface LoginModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  onCreateAccountClick?: () => void;
  onForgotPasswordClick?: () => void;
}

export function SigninModal({
  open,
  onOpenChange,
  trigger,
  onCreateAccountClick,
  onForgotPasswordClick,
}: LoginModalProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: LoginValues) {
    console.log("Login submitted:", values);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger>{trigger}</DialogTrigger>}

      {/* Responsive & enlarged for laptop/desktop */}
      <DialogContent className="w-[94vw] sm:max-w-[540px] md:max-w-[580px] lg:max-w-[620px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        {/* Header */}
        <DialogHeader className="pt-1 pb-1">
          <DialogTitle className="text-center text-2xl sm:text-3xl md:text-[32px] font-semibold tracking-tight text-foreground">
            Log In
          </DialogTitle>
        </DialogHeader>

        {/* Form using shadcn Field primitives */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 pt-2">
          <FieldSet>
            <FieldGroup className="space-y-4 md:space-y-5">
              {/* Email / Phone Field */}
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel
                      htmlFor="login-email"
                      className="text-sm md:text-base font-medium text-foreground/90"
                    >
                      Email / Phone Number
                    </FieldLabel>
                    <Input
                      id="login-email"
                      {...field}
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email or phone number"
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

              {/* Password Field */}
              <Controller
                control={control}
                name="password"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel
                      htmlFor="login-password"
                      className="text-sm md:text-base font-medium text-foreground/90"
                    >
                      Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        className="h-12 md:h-13 rounded-lg border-input pl-4 pr-11 text-sm md:text-base placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground focus:outline-none transition-colors"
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

              {/* Submit / Log In Button */}
              <Button
                type="submit"
                className="w-full h-12 md:h-13 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center gap-2 shadow-none transition-colors cursor-pointer"
              >
                <LogIn className="h-4 w-4 stroke-[2.2]" />
                <span>Log In</span>
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>

        {/* Forgot Password */}
        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onForgotPasswordClick}
            className="text-sm md:text-base font-medium text-foreground/80 hover:text-foreground hover:underline transition-colors cursor-pointer"
          >
            Forgot Password?
          </button>
        </div>

        {/* Divider with 'or' */}
        <div className="relative flex items-center justify-center my-1">
          <div className="w-full border-t border-border" />
          <span className="absolute bg-background px-3 text-xs md:text-sm text-muted-foreground font-normal">
            or
          </span>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Create New Account Button */}
          <Button
            type="button"
            onClick={onCreateAccountClick}
            className="w-full h-12 md:h-13 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center gap-2 shadow-none transition-colors cursor-pointer"
          >
            <UserPlus className="h-4 w-4 stroke-[2.2]" />
            <span>Create New Account</span>
          </Button>

          {/* Continue with Google Button */}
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
        </div>
      </DialogContent>
    </Dialog>
  );
}
