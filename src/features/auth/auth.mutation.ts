import { useMutation } from "@tanstack/react-query";
import { setCountry, setPassword, signup, verifySignup } from "./auth.service";

export const useSignupMutation = () => {
  return useMutation({
    mutationFn: (email: string) => signup(email),
  });
};

export const useForgetPasswordMutation = () => {
  return useMutation({
    mutationFn: (email: string) => signup(email),
  });
};

export const useVerifySignupMutation = () => {
  return useMutation({
    mutationFn: ({ email, otp }: { email: string; otp: string }) =>
      verifySignup(email, otp),
  });
};

export const useSetPasswordMutation = () => {
  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      setPassword(email, password),
  });
};

export const useSetCountryMutation = () => {
  return useMutation({
    mutationFn: ({ email, country }: { email: string; country: string }) =>
      setCountry(email, country),
  });
};
