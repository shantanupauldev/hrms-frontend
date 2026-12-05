import api from "@/lib/api";

export const DailyUpdatesService = {
  update: async (id: number, employeeId: number, dailyUpdate: string) => {
    const res = await api.patch(`/attendance/daily-updates/${id}`, {
      employeeId,
      dailyUpdate,
    });
    return res.data;
  },

  delete: async (id: number, employeeId: number) => {
    const res = await api.delete(`/attendance/daily-updates/${id}`, {
      params: { employeeId },
    });
    return res.data;
  },
};
