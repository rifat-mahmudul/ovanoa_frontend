"use client";

import * as React from "react";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { LogIn, UserPlus, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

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
import { getErrorMessage } from "@/lib/axios";
import { useAuth } from "@/providers/auth-provider";
import { useLoginMutation } from "./auth.mutation";
import { GoogleAuthButton } from "./google-auth-button";

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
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
  const { setAuthSession } = useAuth();
  const router = useRouter();
  const loginMutation = useLoginMutation();

  const { control, handleSubmit, reset } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  function onSubmit(values: LoginValues) {
    loginMutation.mutate(values, {
      onSuccess: (res) => {
        setAuthSession(res.data.accessToken, res.data.user);
        toast.success(res.message || "Welcome back!");
        reset();
        onOpenChange?.(false);
        if (res.data.user.role === "admin") {
          window.location.href =
            process.env.NEXT_PUBLIC_ADMIN_URL || "http://localhost:3002";
        } else if (res.data.user.role === "seller") {
          router.push("/seller");
        }
      },
      onError: (err) => {
        toast.error(getErrorMessage(err, "Invalid email or password"));
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger>{trigger}</DialogTrigger>}

      <DialogContent className="w-[94vw] sm:max-w-[540px] rounded-2xl p-6 sm:p-8 md:p-10 bg-background border shadow-2xl">
        <DialogHeader className="pt-1 pb-1">
          <DialogTitle className="text-center text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Log In
          </DialogTitle>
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
                    <FieldLabel htmlFor="login-email" className="text-sm font-medium">
                      Email
                    </FieldLabel>
                    <Input
                      id="login-email"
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

              <Controller
                control={control}
                name="password"
                render={({ field, fieldState }) => (
                  <Field
                    data-invalid={fieldState.invalid ? true : undefined}
                    className="space-y-2"
                  >
                    <FieldLabel htmlFor="login-password" className="text-sm font-medium">
                      Password
                    </FieldLabel>
                    <div className="relative">
                      <Input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        {...field}
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        className="h-12 rounded-lg pl-4 pr-11 text-sm md:text-base"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                      >
                        {showPassword ? (
                          <Eye className="h-5 w-5" />
                        ) : (
                          <EyeOff className="h-5 w-5" />
                        )}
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
                disabled={loginMutation.isPending}
                className="w-full h-12 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-medium text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="h-4 w-4 stroke-[2.2]" />
                <span>{loginMutation.isPending ? "Signing in..." : "Log In"}</span>
              </Button>
            </FieldGroup>
          </FieldSet>
        </form>

        <div className="text-center pt-1">
          <button
            type="button"
            onClick={onForgotPasswordClick}
            className="text-sm font-medium text-foreground/80 hover:text-primary hover:underline cursor-pointer"
          >
            Forgot Password?
          </button>
        </div>

        <div className="relative flex items-center justify-center my-1">
          <div className="w-full border-t border-border" />
          <span className="absolute bg-background px-3 text-xs text-muted-foreground">
            or
          </span>
        </div>

        <div className="space-y-3">
          <Button
            type="button"
            onClick={onCreateAccountClick}
            variant="outline"
            className="w-full h-12 rounded-lg border-primary text-primary hover:bg-primary/5 font-medium text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <UserPlus className="h-4 w-4 stroke-[2.2]" />
            <span>Create New Account</span>
          </Button>
          <GoogleAuthButton onSuccess={() => onOpenChange?.(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
