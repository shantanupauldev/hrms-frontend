import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const submitWfhTask = createServerFn({ method: "POST" })
  .validator((data: any) => {
    if (!data.employeeId) throw new Error("EmployeeId is required");
    if (!data.dailyUpdate?.trim()) throw new Error("Today's task update is required");
    if (data.dailyUpdate.trim().length < 100) throw new Error("Today's task update must be at least 100 characters");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const token = getAuthToken(headers.get("cookie"));

      if (!token) throw new Error("Authentication required");

      const res = await api.patch("/attendance/wfh-task", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message || error?.message || "Task submission failed",
      );
    }
  });

export const getTodayAttendance = createServerFn({ method: "GET" })
  .validator((data: { empid: any }) => {
    if (!data?.empid) {
      throw new Error("EmpId is required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await api.get(`/attendance/today/${data.empid}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unauthorized",
      );
    }
  });

export const getCompanyAttendanceAnalytics = createServerFn({ method: "GET" })
  .validator((data: { month: number; year: number }) => {
    if (!data?.month) throw new Error("Month is required");
    if (!data?.year) throw new Error("Year is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await api.get(
        `/attendance/analytics/company?month=${data.month}&year=${data.year}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch company analytics",
      );
    }
  });

export const getAttendanceById = createServerFn({ method: "GET" })
  .validator((data: { empid: any; month?: number; year?: number }) => {
    if (!data?.empid) {
      throw new Error("EmpId is required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication required");
      }

      const params: Record<string, any> = {};
      if (data.month) params.month = data.month;
      if (data.year) params.year = data.year;

      const res = await api.get(`/attendance/${data.empid}`, {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unauthorized",
      );
    }
  });

export const getAttendanceByOnlyEmpId = createServerFn({ method: "GET" })
  .validator((data: { empid: any; month?: number; year?: number }) => {
    if (!data?.empid) {
      throw new Error("EmpId is required");
    }
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication required");
      }

      const params: Record<string, any> = {};
      if (data.month) params.month = data.month;
      if (data.year) params.year = data.year;

      const res = await api.get(`/attendance/admin/employee/${data.empid}`, {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unauthorized",
      );
    }
  });

export interface GetAllAttendanceParams {
  page?: number;
  limit?: number;
  search?: string;
  employeeId?: number;
  status?:
    | "PRESENT"
    | "HALF_DAY"
    | "ABSENT"
    | "HOLIDAY"
    | "WEEK_OFF"
    | "LEAVE"
    | "WORK_FROM_HOME";
  workStatus?: "PRESENT" | "HALF_DAY" | "ABSENT";
  dayType?: "WORKING_DAY" | "HOLIDAY" | "WEEK_OFF" | "LEAVE";
  leaveType?: string;
  date?: string;
  fromDate?: string;
  toDate?: string;
  month?: number;
  year?: number;
  sortBy?:
    | "date"
    | "createdAt"
    | "totalWorkingHours"
    | "status"
    | "workStatus"
    | "dayType";
  order?: "ASC" | "DESC";
}

export const getAllAttendance = createServerFn({ method: "GET" })
  .validator((data: GetAllAttendanceParams = {}) => data)
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const params: Record<string, any> = {};

      Object.entries(data).forEach(([key, value]) => {
        if (
          value !== undefined &&
          value !== null &&
          value !== ""
        ) {
          params[key] = value;
        }
      });

      const res = await api.get("/attendance", {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch attendance",
      );
    }
  });
export const getMonthlyAttendanceSummary = createServerFn({ method: "GET" })
  .validator((data: { empid: any; month: number; year: number }) => {
    if (!data?.empid) throw new Error("EmpId is required");
    if (!data?.month) throw new Error("Month is required");
    if (!data?.year) throw new Error("Year is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication required");
      }

      const res = await api.get(
        `/attendance/monthly/${data.empid}?month=${data.month}&year=${data.year}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Unauthorized",
      );
    }
  });

export const getTeamMonthlyDetail = createServerFn({ method: "GET" })
  .validator((data: { managerId: any; month?: number; year?: number }) => {
    if (!data?.managerId) throw new Error("Manager ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");
      const params: Record<string, any> = {};
      if (data.month) params.month = data.month;
      if (data.year) params.year = data.year;
      const res = await api.get(`/attendance/team/${data.managerId}/monthly-detail`, {
        params,
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch team monthly detail",
      );
    }
  });

export const getTeamDailyAttendance = createServerFn({ method: "GET" })
  .validator((data: { managerId: any; date?: string }) => {
    if (!data?.managerId) throw new Error("Manager ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");
      const params: Record<string, any> = {};
      if (data.date) params.date = data.date;
      const res = await api.get(`/attendance/team/${data.managerId}/daily`, {
        params,
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch team daily attendance",
      );
    }
  });

export const getTeamAttendance = createServerFn({ method: "GET" })
  .validator((data: { managerId: any; month?: number; year?: number }) => {
    if (!data?.managerId) throw new Error("Manager ID is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");
      const params: Record<string, any> = {};
      if (data.month) params.month = data.month;
      if (data.year) params.year = data.year;
      const res = await api.get(`/attendance/team/${data.managerId}`, {
        params,
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch team attendance",
      );
    }
  });

export const getEmployeeAttendanceGraph = createServerFn({ method: "GET" })
  .validator(
    (data: { employeeId: number; month?: number; year?: number }) => {
      if (!data.employeeId) throw new Error("Employee ID is required");
      return data;
    },
  )
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");
      const res = await api.get(`/attendance/graph/${data.employeeId}`, {
        headers: { Authorization: `Bearer ${token}` },
        params: { month: data.month, year: data.year },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch attendance graph",
      );
    }
  });

export const getMonthlyAttendanceGrid = createServerFn({ method: "GET" })
  .validator((data: { month: number; year: number }) => {
    if (!data?.month) throw new Error("Month is required");
    if (!data?.year) throw new Error("Year is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication required");
      const res = await api.get("/attendance/report/monthly-grid", {
        headers: { Authorization: `Bearer ${token}` },
        params: { month: data.month, year: data.year },
      });
      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data?.error ||
          error?.message ||
          "Failed to fetch the attendance register",
      );
    }
  });
