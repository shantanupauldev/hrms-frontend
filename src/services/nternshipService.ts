import api from "@/lib/api";

export const InternshipService = {
  sendCertificate: async (empid: string | number) => {
    const res = await api.post(`/internship-certificates/send/${empid}`);
    return res.data;
  },
};