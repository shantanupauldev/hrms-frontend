import api from "@/lib/api";

export const MonthlySummaryService = {
  updateGlobalConfig: async (data: {
    enabled?: boolean;
    extraCcEmails?: string[];
  }) => {
    const res = await api.patch(
      "/monthly-attendance-summary/config/global",
      data,
    );
    return res.data;
  },

  toggleEmployeeConfig: async (employeeId: number, enabled: boolean) => {
    const res = await api.patch(
      `/monthly-attendance-summary/config/employees/${employeeId}`,
      { enabled },
    );
    return res.data;
  },

  previewEmail: async (
    employeeId: number,
    month: number,
    year: number,
  ): Promise<Blob> => {
    const res = await api.get("/monthly-attendance-summary/preview", {
      params: { employeeId, month, year },
      responseType: "blob",
    });
    return res.data;
  },

  triggerSend: async (payload: {
    employeeId?: number;
    month: number;
    year: number;
    force?: boolean;
  }) => {
    const res = await api.post(
      "/monthly-attendance-summary/trigger",
      payload,
    );
    return res.data;
  },

  deleteLog: async (logId: number) => {
    const res = await api.delete(
      `/monthly-attendance-summary/logs/${logId}`,
    );
    return res.data;
  },
};
