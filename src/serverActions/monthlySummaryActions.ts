import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

const getToken = () => {
  const token = getAuthToken(getRequestHeaders().get("cookie"));
  if (!token) throw new Error("Authentication required");
  return token;
};

const authHeader = (token: string) => ({
  Authorization: `Bearer ${token}`,
});

export const getGlobalConfig = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const res = await api.get(
        "/monthly-attendance-summary/config/global",
        { headers: authHeader(getToken()) },
      );
      return res.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err?.message || "Failed to fetch global config",
      );
    }
  },
);

export const getAllEmployeeConfigs = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const res = await api.get(
        "/monthly-attendance-summary/config/employees",
        { headers: authHeader(getToken()) },
      );
      return res.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err?.message || "Failed to fetch employee configs",
      );
    }
  },
);

export const getAllLogs = createServerFn({ method: "GET" })
  .validator((data: { employeeId?: number; month?: number; year?: number }) => data)
  .handler(async ({ data }) => {
    try {
      const res = await api.get("/monthly-attendance-summary/logs", {
        headers: authHeader(getToken()),
        params: {
          ...(data.employeeId ? { employeeId: data.employeeId } : {}),
          ...(data.month ? { month: data.month } : {}),
          ...(data.year ? { year: data.year } : {}),
        },
      });
      return res.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err?.message || "Failed to fetch logs",
      );
    }
  });

export const getFailedLogs = createServerFn({ method: "GET" })
  .validator((data: { month?: number; year?: number }) => data)
  .handler(async ({ data }) => {
    try {
      const res = await api.get(
        "/monthly-attendance-summary/logs/failed",
        {
          headers: authHeader(getToken()),
          params: {
            ...(data.month ? { month: data.month } : {}),
            ...(data.year ? { year: data.year } : {}),
          },
        },
      );
      return res.data;
    } catch (err: any) {
      throw new Error(
        err?.response?.data?.message || err?.message || "Failed to fetch failed logs",
      );
    }
  });
