import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export const userEmployees = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/employees", {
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
  },
);

export type EmployeesListFilter = {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
  employeeType?: string;
  employmentStatus?: string;
  joinFrom?: string;
  joinTo?: string;
  sortBy?: string;
  order?: "ASC" | "DESC";
};

export const getEmployeesList = createServerFn({ method: "GET" })
  .validator((data?: EmployeesListFilter) => data ?? {})
  .handler(async ({ data }) => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication token missing");

      const params: Record<string, any> = {};
      if (data?.page) params.page = data.page;
      if (data?.limit) params.limit = data.limit;
      if (data?.search) params.search = data.search;
      if (data?.department) params.department = data.department;
      if (data?.employeeType) params.employeeType = data.employeeType;
      if (data?.employmentStatus) params.employmentStatus = data.employmentStatus;
      if (data?.joinFrom) params.joinFrom = data.joinFrom;
      if (data?.joinTo) params.joinTo = data.joinTo;
      if (data?.sortBy) params.sortBy = data.sortBy;
      if (data?.order) params.order = data.order;

      const res = await api.get("/employees", {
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

export const userEmployeesActive = createServerFn({
  method: "GET",
})
  .validator((data?: { status?: string; search?: string }) => {
    return {
      status: data?.status || "Active",
      search: data?.search || "",
    };
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();

      const cookieHeader = headers.get("cookie");

      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const params = new URLSearchParams();

      if (data?.status) {
        params.append("status", data.status);
      }

      if (data?.search) {
        params.append("search", data.search);
      }

      const res = await api.get(`/employees/active?${params.toString()}`, {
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

export const getEmployeesById = createServerFn({ method: "GET" })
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

      const res = await api.get(`/employees/${data.empid}`, {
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

export type CreateEmployeeInput = {
  fullName: string;
  email: string;
  phone: string;
  employeeCode: string;
  department: string;
  designation: string;
  dateOfJoining: string;
  dateOfBirthday: string;
  gender: string;
  employeeType: string;
  officialEmail: string;
  location: string;
  managerId: number | null;
  bankName: string;
  bankAccount: string;
  pfId: string;
  panCard: string;
  aadharNo: string;
};

export const createEmployee = createServerFn({ method: "POST" })
  .validator((data: any) => {
    if (!data.fullName) throw new Error("Full name required");
    if (!data.email) throw new Error("Email required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) throw new Error("Authentication required");

      const res = await api.post("/employees", data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      console.error("Create employee failed:", error?.response?.data || error);

      throw new Error(
        error?.response?.data?.message ||
          error?.message ||
          "Internal server error",
      );
    }
  });

export const getManagersList = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const token = getAuthToken(getRequestHeaders().get("cookie"));
      if (!token) throw new Error("Authentication token missing");

      const res = await api.get("/employees/managers", {
        headers: { Authorization: `Bearer ${token}` },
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
  },
);

export const GetUserSelfEmployees = createServerFn({ method: "GET" }).handler(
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
  },
);
