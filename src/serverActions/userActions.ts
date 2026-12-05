import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export type UserListFilter = {
  page?: number;
  limit?: number;
  search?: string;
  role?: string;
  bloodGroup?: string;
  sortBy?: string;
  sortOrder?: "ASC" | "DESC";
};

export const userList = createServerFn({ method: "GET" })
  .validator((data: UserListFilter) => data)
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) throw new Error("Authentication token missing");

      const params: Record<string, any> = {
        page:  data?.page  || 1,
        limit: data?.limit || 10,
      };
      if (data?.search)     params.search     = data.search;
      if (data?.role)       params.role       = data.role;
      if (data?.bloodGroup) params.bloodGroup = data.bloodGroup;
      if (data?.sortBy)     params.sortBy     = data.sortBy;
      if (data?.sortOrder)  params.sortOrder  = data.sortOrder;

      const res = await api.get("/users", {
        params,
        headers: { Authorization: `Bearer ${token}` },
      });

      return res.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Unauthorized"
      );
    }
  });

export const getEmployeesByTeam = createServerFn({ method: "GET" })
  .validator((data: { teamId: string }) => {
    if (!data?.teamId) {
      throw new Error("teamId is required");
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

      const res = await api.get(`/employees/team/${data.teamId}`, {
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
          "Unauthorized"
      );
    }
  });

export const getSelfEmp = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/users/selfall", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data?.data ?? res.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Unauthorized";

      throw new Error(message);
    }
  }
);

export const getSelfProfile = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/auth/profile", {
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
  }
);
export type ManagersFilter = {
  search?: string;
  department?: string;
  employmentStatus?: string;
  page?: number;
  limit?: number;
  sortBy?: "fullName" | "createdAt";
  order?: "ASC" | "DESC";
};

export const getManagers = createServerFn({ method: "GET" })
  .validator((data?: ManagersFilter) => data ?? {})
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication token missing");

      const params: Record<string, any> = {};
      if (data?.search) params.search = data.search;
      if (data?.department) params.department = data.department;
      if (data?.employmentStatus) params.employmentStatus = data.employmentStatus;
      if (data?.page) params.page = data.page;
      if (data?.limit) params.limit = data.limit;
      if (data?.sortBy) params.sortBy = data.sortBy;
      if (data?.order) params.order = data.order;

      const res = await api.get("/employees/managers", {
        headers: { Authorization: `Bearer ${token}` },
        params,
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

export const getUserById = createServerFn({ method: "GET" })
  .validator((data: { userId: string }) => {
    if (!data?.userId) {
      throw new Error("User Id is required");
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

      const res = await api.get(`/users/${data.userId}`, {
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
          "Unauthorized"
      );
    }
  });