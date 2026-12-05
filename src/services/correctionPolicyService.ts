import api from "@/lib/api";

export const CorrectionPolicyService = {
  toggleEmployeeConfig: async (employeeId: number, enabled: boolean) => {
    const res = await api.patch(
      `/attendance/correction/policy/employees/${employeeId}`,
      { enabled },
    );
    return res.data;
  },
};
