import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export type ApplyLeavesInput = {
  employeeId: number;
  leaveType: string;
  startDate: string;
  endDate: string;
  halfDayPeriod?: string;
  reason: string;
};

export const applyLeaves = createServerFn({ method: "POST" })
  .validator((data: any) => {
    if (!data.employeeId) throw new Error("Employee id is required");
    if (!data.leaveType) throw new Error("Leave type is required");

    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const token = getAuthToken(headers.get("cookie"));

      const payload = {
        ...data,
        leaveType: data.leaveType,
        startDate: data.startDate.slice(0, 10),
        endDate: data.endDate.slice(0, 10),
      };

      const res = await api.post("/leaves", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(error?.response?.data?.message || error.message);
    }
  });

export const getMyLeavesBalance = createServerFn({ method: "GET" })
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

      const res = await api.get(`/leaves/balance/${data.empid}`, {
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

export const getLeavesHistory = createServerFn({
  method: "GET",
})
  .validator(
    (data: {
      empid: any;
      page?: number;
      limit?: number;
      status?: string;
      search?: string;
    }) => {
      if (!data?.empid) {
        throw new Error("EmpId is required");
      }

      return data;
    },
  )
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();

      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication required");
      }

      const params = new URLSearchParams();

      params.append("page", String(data.page || 1));

      params.append("limit", String(data.limit || 10));

      if (data.status && data.status !== "ALL") {
        params.append("status", data.status);
      }

      if (data.search) {
        params.append("search", data.search);
      }

      const res = await api.get(
        `/leaves/history/${data.empid}?${params.toString()}`,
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

export const getAllApplyLeaves = createServerFn({
  method: "GET",
})
  .validator(
    (data: {
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
    }) => data,
  )
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const params = new URLSearchParams();

      if (data?.page) params.append("page", String(data.page));

      if (data?.limit) params.append("limit", String(data.limit));

      if (data?.search) params.append("search", data.search);

      if (data?.status && data.status !== "ALL") {
        params.append("status", data.status);
      }

      const res = await api.get(`/leaves?${params.toString()}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res?.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Unauthorized";

      throw new Error(message);
    }
  });

export const getTeamLeaves = createServerFn({ method: "GET" })
  .validator((data: { managerID: any }) => {
    if (!data?.managerID) {
      throw new Error("managerID is required");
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

      const res = await api.get(`/leaves/team/${data.managerID}`, {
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

export const getMyAllLeaves = createServerFn({
  method: "GET",
})
  .validator(
    (data: {
      empid: any;
      page?: number;
      limit?: number;
      search?: string;
      status?: string;
    }) => {
      if (!data?.empid) {
        throw new Error("EmpId is required");
      }

      return data;
    },
  )
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();

      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication required");
      }

      const params = new URLSearchParams({
        page: String(data.page || 1),
        limit: String(data.limit || 10),
      });

      if (data.search && data.search.trim()) {
        params.append("search", data.search);
      }

      if (data.status && data.status !== "ALL") {
        params.append("status", data.status);
      }

      const res = await api.get(
        `/leaves/my/${data.empid}?${params.toString()}`,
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

export const getLeaveBalanceSummary = createServerFn({ method: "GET" })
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

      const res = await api.get(`/leaves/summary/${data.empid}`, {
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

export const getAdminLeaveHistory = createServerFn({
  method: "GET",
})
  .validator(
    (data: {
      empid: any;
      page?: number;
      limit?: number;
      status?: string;
      leaveType?: string;
    }) => {
      if (!data?.empid) {
        throw new Error("EmpId is required");
      }

      return data;
    },
  )
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();

      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication required");
      }

      const params = new URLSearchParams();

      if (data.page) {
        params.append(
          "page",
          String(data.page),
        );
      }

      if (data.limit) {
        params.append(
          "limit",
          String(data.limit),
        );
      }

      if (
        data.status &&
        data.status !== "ALL"
      ) {
        params.append(
          "status",
          data.status,
        );
      }

      if (
        data.leaveType &&
        data.leaveType !== "ALL"
      ) {
        params.append(
          "leaveType",
          data.leaveType,
        );
      }

      const queryString =
        params.toString();

      const res = await api.get(
        `/leaves/admin/history/${data.empid}${
          queryString
            ? `?${queryString}`
            : ""
        }`,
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

export const getCarryForwardHistory = createServerFn({
  method: "GET",
})
  .validator(
    (data: { empid: any; page?: number; limit?: number }) => {
      if (!data?.empid) {
        throw new Error("EmpId is required");
      }

      return data;
    },
  )
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();

      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication required");
      }

      const params = new URLSearchParams();

      if (data.page) {
        params.append("page", String(data.page));
      }

      if (data.limit) {
        params.append("limit", String(data.limit));
      }

      const queryString = params.toString();

      const res = await api.get(
        `/leaves/carry-forward/${data.empid}${
          queryString ? `?${queryString}` : ""
        }`,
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

export const getOnLeaveTodayAndTomorrow = createServerFn({
  method: "GET",
}).handler(async () => {
  try {
    const headers = getRequestHeaders();
    const cookieHeader = headers.get("cookie");
    const token = getAuthToken(cookieHeader);

    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await api.get("/leaves/on-leave", {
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
        "Failed to fetch on-leave data",
    );
  }
});