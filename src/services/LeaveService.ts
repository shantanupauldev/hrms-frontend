import api from "@/lib/api";
import { axiosApi } from "@/lib/axios";

export const LeaveService = {
  updateLeave: async (id: number, payload: any) => {
    const res = await api.patch(`/leaves/balance/${id}`, payload);
    return res.data;
  },

  ActionLeaves: async (id: number, payload: any) => {
    const res = await api.patch(`/leaves/${id}/action`, payload);
    return res.data;
  },

  DeleteLeaves: async (id: number) => {
    const res = await api.delete(`/leaves/${id}`);
    return res.data;
  },

  CancelLeave: async (id: number) => {
    const res = await axiosApi.patch(`/leaves/${id}/cancel`);
    return res.data;
  },

  syncAllBalances: async () => {
    const res = await api.post(`/leaves/balance/sync-all`);
    return res.data;
  },

  downloadMonthlyReport: async (params: {
    month: number;
    year: number;
    format: "excel" | "pdf";
    employeeId?: number;
  }) => {
    const res = await api.get("/leaves/report/monthly", {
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
    const res = await api.get("/leaves/report/yearly", {
      params,
      responseType: "blob",
    });
    return res.data;
  },
};
