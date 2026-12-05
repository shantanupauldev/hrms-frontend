import api from "@/lib/api";

export const AttendanceService = {
  downloadMonthlyReport: async (params: {
    month: number;
    year: number;
    format: "excel" | "pdf";
    employeeId?: number;
  }) => {
    const res = await api.get("/attendance/report/monthly", {
      params,
      responseType: "blob",
    });
    return res.data;
  },

  downloadYearlyReport: async (params: {
    year: number;
    format: "excel" | "pdf";
    employeeId?: number;
  }) => {
    const res = await api.get("/attendance/report/yearly", {
      params,
      responseType: "blob",
    });
    return res.data;
  },

  downloadMonthlyGridExcel: async (params: {
    month?: number;
    year?: number;
    startDate?: string;
    endDate?: string;
    employeeId?: number;
  }) => {
    const res = await api.get("/attendance/report/monthly-grid/excel", {
      params,
      responseType: "blob",
    });
    return res.data;
  },
};
