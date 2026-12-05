import api from "@/lib/api";

export const HolidayService = {
  deleteHolidayById: async (id: any) => {
    const res = await api.delete(`/holidays/${id}`);
    return res?.data;
  },

  uploadHolidayExcel: async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await api.post("/holidays/upload", formData);
    return res.data;
  },

  updateHolidaybyId: async (id: any, payload: any) => {
    const res = await api.patch(`/holidays/${id}`, payload);
    return res?.data;
  },
};
