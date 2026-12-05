import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export interface DailyUpdateFilter {
  search?: string;
  employeeId?: number;
  fromDate?: string;
  toDate?: string;
  page?: number;
  limit?: number;
  order?: "ASC" | "DESC";
}

const buildParams = (filter?: DailyUpdateFilter) => {
  const params: Record<string, any> = {};
  if (filter?.search) params.search = filter.search;
  if (filter?.employeeId) params.employeeId = filter.employeeId;
  if (filter?.fromDate) params.fromDate = filter.fromDate;
  if (filter?.toDate) params.toDate = filter.toDate;
  params.page = filter?.page ?? 1;
  params.limit = filter?.limit ?? 10;
  if (filter?.order) params.order = filter.order;
  return params;
};

export const getMyDailyUpdates = createServerFn({ method: "GET" })
  .validator((data: { employeeId: number; filter?: DailyUpdateFilter }) => {
    if (!data.employeeId) throw new Error("Employee ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get(`/attendance/daily-updates/my/${data.employeeId}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: buildParams(data.filter),
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch daily updates",
      );
    }
  });

export const getTeamDailyUpdates = createServerFn({ method: "GET" })
  .validator((data: { managerId: number; filter?: DailyUpdateFilter }) => {
    if (!data.managerId) throw new Error("Manager ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get(`/attendance/daily-updates/team/${data.managerId}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: buildParams(data.filter),
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch team daily updates",
      );
    }
  });

export const getAllDailyUpdates = createServerFn({ method: "GET" })
  .validator((data?: { filter?: DailyUpdateFilter }) => data ?? {})
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get("/attendance/daily-updates", {
        headers: { Authorization: `Bearer ${token}` },
        params: buildParams(data?.filter),
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch daily updates",
      );
    }
  });
