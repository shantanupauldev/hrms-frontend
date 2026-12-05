import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import api from "@/lib/serverApi";
import getAuthToken from "@/Utility/getAuthToken";

export interface SalaryStructureInput {
  empId: string | number;
  basic: number;
  includeHra: boolean;
  includeSpecialAllowance: boolean;
  specialAllowance: number;
  includeGratuity: boolean;
  includeTds: boolean;
  remarks?: string;
}

export const upsertSalaryStructure = createServerFn({ method: "POST" })
  .validator((data: SalaryStructureInput) => {
    if (!data.empId) {
      throw new Error("Employee ID is required");
    }

    if (!data.basic || data.basic <= 0) {
      throw new Error("Basic salary must be greater than zero");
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

      const { empId, ...payload } = data;

      const res = await api.post(
        `/employee-salary-structure/${empId}`,
        payload,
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
          "Failed to update salary structure",
      );
    }
  });

type PayrollQueryInput = {
  month: string;
  year: number;
};

export const getPayrollByMonth = createServerFn({ method: "GET" })
  .validator((data: PayrollQueryInput) => {
    if (!data?.month) throw new Error("month is required");
    if (!data?.year) throw new Error("year is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const { month, year } = data;
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/payroll", {
        params: { month, year },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch payroll";

      throw new Error(message);
    }
  });

export const getCurrentSalary = createServerFn({ method: "GET" })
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

      const res = await api.get(
        `/employee-salary-structure/current/${data.empid}`,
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

export const getHistorySalary = createServerFn({ method: "GET" })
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

      const res = await api.get(
        `/employee-salary-structure/history/${data.empid}`,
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

export const getSalaryById = createServerFn({ method: "GET" })
  .validator((data: { salaryId: any }) => {
    if (!data?.salaryId) {
      throw new Error("SalaryId is required");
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

      const res = await api.get(`/payroll/${data.salaryId}`, {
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

type AutoPayrollInput = {
  empId: number | string;
  month: string;
  year: number;
  unpaidLeaveDays: number;
  leavesTaken: number;
  totalLeaves: number;
  remarks?: string;
};

export const generatePayrollJson = createServerFn({ method: "POST" })
  .validator((data: AutoPayrollInput) => {
    if (!data.empId) throw new Error("Employee is required");
    if (!data.month) throw new Error("Month is required");
    if (!data.year) throw new Error("Year is required");
    return data;
  })
  .handler(async ({ data }) => {
    const headers = getRequestHeaders();
    const token = getAuthToken(headers.get("cookie"));

    if (!token) {
      throw new Error("Authentication required");
    }

    const { empId, month, year, ...body } = data;

    const res = await api.post(`/payroll/auto/${empId}/json`, body, {
      params: { month, year },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  });

export const sendSalarySlipToMailId = createServerFn({ method: "POST" })
  .validator((data: any) => {
    if (!data.salaryId) {
      throw new Error("Salary ID is required");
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

      const { salaryId } = data;

      const res = await api.post(
        `/payroll/send-email/${salaryId}`,
        {}, // no request body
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
          "Failed to send salary slip",
      );
    }
  });

export const getMailSendStatus = createServerFn({ method: "GET" })
  .validator((data: { salaryId: any }) => {
    if (!data?.salaryId) {
      throw new Error("SalaryId is required");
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

      const res = await api.get(`/payroll/${data.salaryId}/email-status`, {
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

export const getMySalaryEmpOnly = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/payroll/my/salaries", {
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

export const createSalaryStructureV2 = createServerFn({ method: "POST" })
  .validator((data: SalaryStructureInput) => {
    if (!data.empId) {
      throw new Error("Employee ID is required");
    }

    if (!data.basic || data.basic <= 0) {
      throw new Error("Basic salary must be greater than zero");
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

      const { empId, ...payload } = data;

      const res = await api.post(
        `/v2/employee-salary-structure/${empId}`,
        payload,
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
          "Failed to update salary structure",
      );
    }
  });

export const getCurrentSalaryV2 = createServerFn({ method: "GET" })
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

      const res = await api.get(
        `/v2/employee-salary-structure/current/${data.empid}`,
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

export const getHistorySalaryV2 = createServerFn({
  method: "GET",
})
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

      const res = await api.get(
        `/v2/employee-salary-structure/history/${data.empid}`,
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

export const generatePayrollJsonV2 = createServerFn({ method: "POST" })
  .validator((data: AutoPayrollInput) => {
    if (!data.empId) throw new Error("Employee is required");
    if (!data.month) throw new Error("Month is required");
    if (!data.year) throw new Error("Year is required");
    return data;
  })
  .handler(async ({ data }) => {
    const headers = getRequestHeaders();
    const token = getAuthToken(headers.get("cookie"));

    if (!token) {
      throw new Error("Authentication required");
    }

    const { empId, month, year, ...body } = data;

    const res = await api.post(`/v2/payroll/auto/${empId}/json`, body, {
      params: { month, year },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return res.data;
  });

export const getPayrollByMonthV2 = createServerFn({ method: "GET" })
  .validator((data: PayrollQueryInput) => {
    if (!data?.month) throw new Error("month is required");
    if (!data?.year) throw new Error("year is required");
    return data;
  })
  .handler(async ({ data }) => {
    try {
      const { month, year } = data;
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);

      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/v2/salary", {
        params: { month, year },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data;
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to fetch payroll";

      throw new Error(message);
    }
  });

export const getMailSendStatusV2 = createServerFn({ method: "GET" })
  .validator((data: { salaryId: any }) => {
    if (!data?.salaryId) {
      throw new Error("SalaryId is required");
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

      const res = await api.get(`/v2/salary/${data.salaryId}/email-status`, {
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

export const getSalaryByIdV2 = createServerFn({ method: "GET" })
  .validator((data: { salaryId: any }) => {
    if (!data?.salaryId) {
      throw new Error("SalaryId is required");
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

      const res = await api.get(`/v2/salary/${data.salaryId}`, {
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

export const sendSalarySlipToMailIdV2 = createServerFn({ method: "POST" })
  .validator((data: any) => {
    if (!data.salaryId) {
      throw new Error("Salary ID is required");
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

      const { salaryId } = data;

      const res = await api.post(
        `/v2/salary/send-email/${salaryId}`,
        {}, // no request body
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
          "Failed to send salary slip",
      );
    }
  });

export const getEmpSelfViewCurrentSalaryV2 = createServerFn({
  method: "GET",
}).handler(async () => {
  try {
    const headers = getRequestHeaders();
    const cookieHeader = headers.get("cookie");

    const token = getAuthToken(cookieHeader);
    if (!token) {
      throw new Error("Authentication required");
    }

    const res = await api.get(`/v2/employee-salary-structure/my/current`, {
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

export const getMySalaryEmpOnlyV2 = createServerFn({ method: "GET" }).handler(
  async () => {
    try {
      const headers = getRequestHeaders();
      const cookieHeader = headers.get("cookie");
      const token = getAuthToken(cookieHeader);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const res = await api.get("/v2/salary/my/salaries/all", {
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