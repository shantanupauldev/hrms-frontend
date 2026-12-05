import axios from "axios";
import { axiosApi } from "@/lib/axios";
import { SERVER_SIDR_API } from "../config";

export interface LoginPayload {
  email: string;
  password: string;
  deviceId: string;
  deviceType?: "MOBILE" | "LAPTOP";
  platform?: string;
  deviceName?: string;
  idSource?: "HARDWARE" | "PLATFORM" | "BROWSER";
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    roles: string[];
    createdAt: string;
    updatedAt: string;
  };
}

export const loginApi = async (
  payload: LoginPayload
): Promise<LoginResponse> => {
  const { data } = await axios.post<LoginResponse>(
    `${SERVER_SIDR_API}/auth/login`,
    payload
  );
  return data;
};

export const ResetPassword = async (payload: {
  token: string;
  newPassword: string;
}) => {
  const res = await axios.post(`${SERVER_SIDR_API}/users/reset-password`, payload);
  return res.data;
};

export const ForgotPassword = async (payload: { email: string }) => {
  const res = await axios.post(`${SERVER_SIDR_API}/users/forgot-password`, payload);
  return res.data;
};

export const logoutApi = async (): Promise<void> => {
  await axiosApi.post("/auth/logout");
};

export interface SsoConfig {
  sso: boolean;
  googleClientId: string | null;
  ssoOnly: boolean;
}

export const getSsoConfig = async (): Promise<SsoConfig> => {
  const { data } = await axios.get<SsoConfig>(`${SERVER_SIDR_API}/auth/sso/config`);
  return data;
};

// Full-page navigation target: the backend starts the SSO (Authentik) sign-in.
export const ssoLoginUrl = `${SERVER_SIDR_API}/auth/oidc/login`;

type DeviceInput = Omit<LoginPayload, "email" | "password">;

export const ssoExchangeApi = async (
  payload: DeviceInput & { code: string }
): Promise<LoginResponse> => {
  const { data } = await axios.post<LoginResponse>(
    `${SERVER_SIDR_API}/auth/oidc/exchange`,
    payload
  );
  return data;
};

export const googleLoginApi = async (
  payload: DeviceInput & { credential: string }
): Promise<LoginResponse> => {
  const { data } = await axios.post<LoginResponse>(
    `${SERVER_SIDR_API}/auth/google`,
    payload
  );
  return data;
};
