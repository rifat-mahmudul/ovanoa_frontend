import { api } from "@/lib/axios";
import type { ApiResponse, User } from "@/types";

export const signup = async (email: string) => {
  const response = await api.post<ApiResponse<string>>("/auth/signup", {
    email,
  });
  return response.data;
};

export const resendOtp = async (
  email: string,
  purpose: "signup" | "forgot" = "signup",
) => {
  const response = await api.post<ApiResponse<{ email: string }>>(
    "/auth/resend-otp",
    { email, purpose },
  );
  return response.data;
};

export const verifySignup = async (email: string, otp: string) => {
  const response = await api.post<
    ApiResponse<{ email: string; setupToken: string }>
  >("/auth/signup-verify", { email, otp });
  return response.data;
};

export const setPassword = async (
  email: string,
  password: string,
  setupToken: string,
) => {
  const response = await api.patch<
    ApiResponse<{ accessToken: string; user: User }>
  >("/auth/set-password", { email, password, setupToken });
  return response.data;
};

export const setCountry = async (
  email: string,
  country: string,
  setupToken?: string,
) => {
  const response = await api.patch<ApiResponse<User>>("/auth/set-country", {
    email,
    country,
    setupToken,
  });
  return response.data;
};

export const login = async (email: string, password: string) => {
  const response = await api.post<
    ApiResponse<{ accessToken: string; user: User }>
  >("/auth/login", { email, password });
  return response.data;
};

export const googleLogin = async (idToken: string) => {
  const response = await api.post<
    ApiResponse<{ accessToken: string; user: User }>
  >("/auth/google", { idToken });
  return response.data;
};

export const forgotPassword = async (email: string) => {
  const response = await api.post<
    ApiResponse<{ email: string; sent: boolean }>
  >("/auth/forgot-password", { email });
  return response.data;
};

export const verifyForgotOtp = async (email: string, otp: string) => {
  const response = await api.post<
    ApiResponse<{ email: string; setupToken: string }>
  >("/auth/verify-email", { email, otp });
  return response.data;
};

export const resetPassword = async (
  email: string,
  newPassword: string,
  setupToken: string,
) => {
  const response = await api.post<ApiResponse<{ email: string }>>(
    "/auth/reset-password",
    { email, newPassword, setupToken },
  );
  return response.data;
};

export const changePassword = async (
  oldPassword: string,
  newPassword: string,
) => {
  const response = await api.post<ApiResponse<{ updated: boolean }>>(
    "/auth/change-password",
    { oldPassword, newPassword },
  );
  return response.data;
};
