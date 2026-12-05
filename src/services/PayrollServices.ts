import api from "@/lib/api";

export const PayrollService = {
  downloadSalaryPdf: async (salaryId: number) => {
    const res = await api.get(`/payroll/${salaryId}/pdf`, {
      responseType: "blob",
    });

    return res.data;
  },

  deleteSalaryById: async (id: number) => {
    const res = await api.delete(`/payroll/${id}`);
    return res.data;
  },

  deleteSalaryByIdV2: async (id: number) => {
    const res = await api.delete(`/v2/salary/${id}`);
    return res.data;
  },
  downloadSalaryPdfV2: async (salaryId: number) => {
    const res = await api.get(`/v2/salary/${salaryId}/pdf`, {
      responseType: "blob",
    });

    return res.data;
  },

  // Download salary slip PDF (EMP ONLY)
  downloadMySalarySlip: async (salaryId: number) => {
    const res = await api.get(`/payroll/my/pdf/${salaryId}`, {
      responseType: "blob",
    });

    return res.data;
  },

  downloadMySalarySlipV2: async (salaryId: number) => {
    const res = await api.get(`/v2/salary/my/pdf/${salaryId}`, {
      responseType: "blob",
    });

    return res.data;
  },
};
