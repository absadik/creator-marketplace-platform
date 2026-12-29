import { apiRequest } from "../lib/api";

export type AccountType = "advertiser" | "creator";

export interface RegisterData {
  full_name: string;
  email: string;
  password: string;
  account_type: AccountType;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  user: {
    id: string;
    email: string;
  };
  email_confirmation_required?: boolean;
}

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  account_type: AccountType | "support" | "admin" | null;
  account_status: "pending" | "active" | "suspended" | "closed";
}

export interface LoginResponse {
  access_token: string;
  refresh_token: string;
  token_type: string;
  message: string;
  user: {
    id: string;
    email: string;
  };
}

export function registerUser(data: RegisterData) {
  return apiRequest<AuthResponse>("/api/v1/auth/register", {
    method: "POST",
    body: data,
  });
}

export function loginUser(data: LoginData) {
  return apiRequest<LoginResponse>("/api/v1/auth/login", {
    method: "POST",
    body: data,
  });
}

export function getCurrentUser(token: string) {
  return apiRequest<UserProfile>("/api/v1/auth/me", {
    method: "GET",
    token,
  });
}
