import api from "@/lib/api";
import type { ShiftInput } from "@/serverActions/shiftAction";

export const ShiftService = {
  create: async (data: ShiftInput) => {
    const res = await api.post("/shifts", data);
    return res.data;
  },

  update: async (id: number, data: Partial<ShiftInput>) => {
    const res = await api.patch(`/shifts/${id}`, data);
    return res.data;
  },

  delete: async (id: number) => {
    const res = await api.delete(`/shifts/${id}`);
    return res.data;
  },
};
