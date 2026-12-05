import api from "@/lib/api";

// DELETE methods not supported by createServerFn — kept client-side
export const LogsService = {
  deleteOne: async (id: number) => {
    const res = await api.delete(`/logs/errors/${id}`);
    return res.data;
  },

  deleteAll: async () => {
    const res = await api.delete("/logs/errors/all");
    return res.data;
  },

  purge: async (days: number) => {
    const res = await api.delete(`/logs/errors/purge/${days}`);
    return res.data;
  },
};
