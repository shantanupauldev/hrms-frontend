import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export type CorrectionType = "CLOCK_IN" | "CLOCK_OUT";
export type CorrectionStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface SubmitCorrectionInput {
  employeeId: number;
  date: string;
  type: CorrectionType;
  requestedTime: string;
  reason: string;
  attendanceId?: number;
  latitude?: string;
  longitude?: string;
  dailyUpdate?: string;
}

export interface CorrectionActionInput {
  correctionId: number;
  status: "APPROVED" | "REJECTED";
  approvedTime?: string;
  approverComment?: string;
}

export const submitCorrectionRequest = createServerFn({ method: "POST" })
  .validator((data: SubmitCorrectionInput) => {
    if (!data.employeeId) throw new Error("Employee ID is required");
    if (!data.date) throw new Error("Date is required");
    if (!data.type) throw new Error("Type (CLOCK_IN / CLOCK_OUT) is required");
    if (!data.requestedTime) throw new Error("Requested time is required");
    if (!data.reason?.trim()) throw new Error("Reason is required");
    if (data.type === "CLOCK_OUT") {
      if (!data.dailyUpdate?.trim()) {
        throw new Error("A daily task update is required for a clock-out correction");
      }
      if (data.dailyUpdate.trim().length < 100) {
        throw new Error("Daily task update must be at least 100 characters");
      }
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const { latitude, longitude, ...rest } = data;
      const body: Record<string, unknown> = { ...rest };
      if (latitude) body.latitude = latitude;
      if (longitude) body.longitude = longitude;

      const res = await api.post("/attendance/correction", body, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to submit correction request"
      );
    }
  });

export const getMyCorrectionRequests = createServerFn({ method: "GET" })
  .validator(
    (data: {
      employeeId: number;
      page?: number;
      limit?: number;
      status?: CorrectionStatus;
      search?: string;
    }) => {
      if (!data.employeeId) throw new Error("Employee ID is required");
      return data;
    },
  )
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const params = new URLSearchParams({
        page: String(data.page ?? 1),
        limit: String(data.limit ?? 10),
      });
      if (data.status) params.append("status", data.status);
      if (data.search) params.append("search", data.search);

      const res = await api.get(
        `/attendance/correction/my/${data.employeeId}?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch correction requests"
      );
    }
  });

export const getAllCorrectionRequests = createServerFn({ method: "GET" })
  .validator(
    (data: {
      page?: number;
      limit?: number;
      status?: CorrectionStatus;
      employeeId?: number;
      search?: string;
    }) => data
  )
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const params = new URLSearchParams({
        page: String(data?.page ?? 1),
        limit: String(data?.limit ?? 10),
      });
      if (data?.status) params.append("status", data.status);
      if (data?.employeeId) params.append("employeeId", String(data.employeeId));
      if (data?.search) params.append("search", data.search);

      const res = await api.get(
        `/attendance/correction?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch correction requests"
      );
    }
  });

// ─── Admin: view correction penalty history (independent of payroll) ─────────

export const getCorrectionPenalties = createServerFn({ method: "GET" })
  .validator(
    (data: {
      page?: number;
      limit?: number;
      employeeId?: number;
      search?: string;
      month?: number;
      year?: number;
    }) => data
  )
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const params = new URLSearchParams({
        page: String(data?.page ?? 1),
        limit: String(data?.limit ?? 10),
      });
      if (data?.employeeId) params.append("employeeId", String(data.employeeId));
      if (data?.search) params.append("search", data.search);
      if (data?.month) params.append("month", String(data.month));
      if (data?.year) params.append("year", String(data.year));

      const res = await api.get(
        `/attendance/correction/penalties?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch correction penalties"
      );
    }
  });

export const getTeamCorrectionRequests = createServerFn({ method: "GET" })
  .validator(
    (data: {
      managerId: number;
      page?: number;
      limit?: number;
      status?: CorrectionStatus;
      search?: string;
    }) => {
      if (!data.managerId) throw new Error("Manager ID is required");
      return data;
    }
  )
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const params = new URLSearchParams({
        page: String(data.page ?? 1),
        limit: String(data.limit ?? 10),
      });
      if (data.status) params.append("status", data.status);
      if (data.search) params.append("search", data.search);

      const res = await api.get(
        `/attendance/correction/team/${data.managerId}?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to fetch team correction requests"
      );
    }
  });

// ─── Delete a correction request (PENDING or REJECTED only) ──────────────────

export const deleteCorrectionRequest = createServerFn({ method: "POST" })
  .validator((data: { correctionId: number }) => {
    if (!data.correctionId) throw new Error("Correction ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const res = await api.delete(`/attendance/correction/${data.correctionId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Failed to delete correction request"
      );
    }
  });

export const actionCorrectionRequest = createServerFn({ method: "POST" })
  .validator((data: CorrectionActionInput) => {
    if (!data.correctionId) throw new Error("Correction ID is required");
    if (!data.status) throw new Error("Status (APPROVED / REJECTED) is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");

      const { correctionId, ...body } = data;

      const res = await api.patch(
        `/attendance/correction/${correctionId}/action`,
        body,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Action failed"
      );
    }
  });
