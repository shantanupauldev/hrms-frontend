import api from "@/lib/api";

export const UserServices = {
  updateSelf: async (data: any) => {
    const res = await api.patch("/users/self", data);
    return res.data;
  },

  updatePassword: async (payload: any) => {
    const res = await api.patch("/users/self/password", payload);
    return res.data;
  },

  updatePasswordByAdmin: async (payload: any, id: number) => {
    const res = await api.patch(`/users/${id}/password`, payload);
    return res.data;
  },

  updateRoles: async (id: number, roles: any) => {
    const res = await api.patch(`/users/${id}/roles`, { roles });
    return res.data;
  },

  resetDiviceId: async (id: number) => {
    const res = await api.patch(`/users/${id}/reset-devices`);
    return res.data;
  },

  getDevices: async (id: number) => {
    const res = await api.get(`/users/${id}/devices`);
    return res.data;
  },

  resetDevice: async (id: number, deviceRowId: number) => {
    const res = await api.delete(`/users/${id}/devices/${deviceRowId}`);
    return res.data;
  },
};
