import api from "@/lib/api";

export const EmpService = {
  createEmployee: async (payload: any) => {
    const res = await api.post("/employees", payload);
    return res.data;
  },

  update: async (id: number, payload: any) => {
    const res = await api.patch(`/employees/${id}`, payload);
    return res.data;
  },
};
