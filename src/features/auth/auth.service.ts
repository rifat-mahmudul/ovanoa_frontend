import { api } from "@/lib/axios";

export interface SignupResponse {
  message: string;
  data: string;
}

export interface VerifySignupResponse {
  message: string;
  data: string;
}

export interface SetPasswordResponse {
  message: string;
  data: {
    id: string;
    email: string;
  };
}

export interface SetCountryResponse {
  message: string;
  data: {
    id: string;
    email: string;
    country: string;
  };
}

export const signup = async (email: string) => {
  const response = await api.post<SignupResponse>("/auth/signup", {
    email,
  });

  return response.data;
};

export const verifySignup = async (email: string, otp: string) => {
  const response = await api.post<VerifySignupResponse>("/auth/signup-verify", {
    email,
    otp,
  });

  return response.data;
};

export const setPassword = async (email: string, password: string) => {
  const response = await api.patch<SetPasswordResponse>("/auth/set-password", {
    email,
    password,
  });

  return response.data;
};

export const setCountry = async (email: string, country: string) => {
  const response = await api.patch<SetCountryResponse>("/auth/set-country", {
    email,
    country,
  });

  return response.data;
};
