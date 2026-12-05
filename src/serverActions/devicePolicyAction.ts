import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export interface DevicePolicy {
  id: number;
  isEnabled: boolean;
  updatedAt: string;
}

export interface UpdateDevicePolicyInput {
  isEnabled: boolean;
}

export interface DeviceUserConfig {
  id: number;
  userId: number;
  enabled: boolean;
  updatedAt: string;
}

export const getDevicePolicy = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/auth/device-policy", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as DevicePolicy;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch device policy",
      );
    }
  },
);

export const updateDevicePolicy = createServerFn({ method: "POST" })
  .validator((data: UpdateDevicePolicyInput) => data)
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.patch("/auth/device-policy", data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as DevicePolicy;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to update device policy",
      );
    }
  });

export const getDeviceUserConfigs = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/auth/device-policy/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as DeviceUserConfig[];
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch device user configs",
      );
    }
  },
);

export const updateDeviceUserConfig = createServerFn({ method: "POST" })
  .validator((data: { userId: number; enabled: boolean }) => data)
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.patch(
        `/auth/device-policy/users/${data.userId}`,
        { enabled: data.enabled },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      return res.data as DeviceUserConfig;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to update device user config",
      );
    }
  });
