import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export type LogsFilter = {
  page?: number;
  limit?: number;
  statusCode?: number;
  path?: string;
  from?: string;
  to?: string;
};

export const getErrorLogs = createServerFn({ method: "GET" })
  .validator((data?: LogsFilter) => data ?? {})
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const params: Record<string, any> = {};
      if (data?.page) params.page = data.page;
      if (data?.limit) params.limit = data.limit;
      if (data?.statusCode) params.statusCode = data.statusCode;
      if (data?.path) params.path = data.path;
      if (data?.from) params.from = data.from;
      if (data?.to) params.to = data.to;

      const res = await api.get("/logs/errors", {
        headers: { Authorization: `Bearer ${token}` },
        params,
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });

export const getErrorLog = createServerFn({ method: "GET" })
  .validator((data: { id: number }) => {
    if (!data.id) throw new Error("Log ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.get(`/logs/errors/${data.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });
