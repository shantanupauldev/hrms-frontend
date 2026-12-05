import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export interface CorrectionPolicy {
  id: number;
  isEnabled: boolean;
  weeklyLimit: number;
  monthlyLimit: number;
  penaltyAmount: number;
  minDailyUpdateLength: number;
  updatedAt: string;
}

export interface UpdateCorrectionPolicyInput {
  isEnabled?: boolean;
  weeklyLimit?: number;
  monthlyLimit?: number;
  penaltyAmount?: number;
  minDailyUpdateLength?: number;
}

export interface CorrectionEmployeeConfig {
  id: number;
  employeeId: number;
  enabled: boolean;
  updatedAt: string;
}

export const getCorrectionPolicy = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/attendance/correction/policy", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as CorrectionPolicy;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch correction policy",
      );
    }
  },
);

export const getCorrectionEmployeeConfigs = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/attendance/correction/policy/employees", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as CorrectionEmployeeConfig[];
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch employee configs",
      );
    }
  },
);

export const updateCorrectionPolicy = createServerFn({ method: "POST" })
  .validator((data: UpdateCorrectionPolicyInput) => data)
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.patch("/attendance/correction/policy", data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data as CorrectionPolicy;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to update correction policy",
      );
    }
  });
