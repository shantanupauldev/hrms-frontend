import { createServerFn } from "@tanstack/react-start";
import axios from "axios";
import { API_BASE_URL } from "@/config";

export interface LoginInput {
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
    email: string;
    fullName: string;
    roles: string[];
  };
}

export const loginUser = createServerFn({ method: "POST" })
  .validator((data: LoginInput) => {
    if (!data.email.trim()) throw new Error("Email is required");
    if (!data.password.trim()) throw new Error("Password is required");
    if (!data.deviceId.trim()) throw new Error("deviceId is required");

    return data;
  })
  .handler(async ({ data }) => {
    try {
      const res = await axios.post<LoginResponse>(
        `${API_BASE_URL}/auth/login`,
        data
      );
      return res?.data;
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Failed to login user";
      throw new Error(message);
    }
  });
