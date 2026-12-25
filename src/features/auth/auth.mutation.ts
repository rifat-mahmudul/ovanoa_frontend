import { useMutation } from "@tanstack/react-query";
import {
  changePassword,
  forgotPassword,
  login,
  resendOtp,
  resetPassword,
  setCountry,
  setPassword,
  signup,
  verifyForgotOtp,
  verifySignup,
} from "./auth.service";

export const useSignupMutation = () =>
  useMutation({ mutationFn: (email: string) => signup(email) });

export const useResendOtpMutation = () =>
  useMutation({
    mutationFn: ({
      email,
      purpose,
    }: {
      email: string;
      purpose: "signup" | "forgot";
    }) => resendOtp(email, purpose),
  });

export const useLoginMutation = () =>
  useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
  });

export const useForgetPasswordMutation = () =>
  useMutation({ mutationFn: (email: string) => forgotPassword(email) });

export const useVerifySignupMutation = () =>
  useMutation({
    mutationFn: ({ email, otp }: { email: string; otp: string }) =>
      verifySignup(email, otp),
  });

export const useVerifyForgotOtpMutation = () =>
  useMutation({
    mutationFn: ({ email, otp }: { email: string; otp: string }) =>
      verifyForgotOtp(email, otp),
  });

export const useSetPasswordMutation = () =>
  useMutation({
    mutationFn: ({
      email,
      password,
      setupToken,
    }: {
      email: string;
      password: string;
      setupToken: string;
    }) => setPassword(email, password, setupToken),
  });

export const useResetPasswordMutation = () =>
  useMutation({
    mutationFn: ({
      email,
      newPassword,
      setupToken,
    }: {
      email: string;
      newPassword: string;
      setupToken: string;
    }) => resetPassword(email, newPassword, setupToken),
  });

export const useSetCountryMutation = () =>
  useMutation({
    mutationFn: ({
      email,
      country,
      setupToken,
    }: {
      email: string;
      country: string;
      setupToken?: string;
    }) => setCountry(email, country, setupToken),
  });

export const useChangePasswordMutation = () =>
  useMutation({
    mutationFn: ({
      oldPassword,
      newPassword,
    }: {
      oldPassword: string;
      newPassword: string;
    }) => changePassword(oldPassword, newPassword),
  });
