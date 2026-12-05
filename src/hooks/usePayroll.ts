import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  createSalaryStructureV2,
  generatePayrollJson,
  generatePayrollJsonV2,
  getCurrentSalary,
  getCurrentSalaryV2,
  getEmpSelfViewCurrentSalaryV2,
  getHistorySalary,
  getHistorySalaryV2,
  getMailSendStatus,
  getMailSendStatusV2,
  getMySalaryEmpOnly,
  getMySalaryEmpOnlyV2,
  getPayrollByMonth,
  getPayrollByMonthV2,
  getSalaryById,
  getSalaryByIdV2,
  sendSalarySlipToMailId,
  sendSalarySlipToMailIdV2,
  upsertSalaryStructure,
} from "@/serverActions/payrollActions";
import { notify } from "@/lib/notify";

export const useUpsertSalary = () => {
  const queryClient = useQueryClient();
  const saveSalary = useServerFn(upsertSalaryStructure);

  return useMutation({
    mutationFn: (payload: any) =>
      saveSalary({
        data: payload,
      }),

    onSuccess: () => {
      notify.success("Salary structure saved successfully");
      queryClient.invalidateQueries({ queryKey: ["emp-list"] });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to save salary structure");
    },
  });
};

type UseAllSalaryArgs = {
  month: string;
  year: number;
};

export const useAllSalary = ({ month, year }: UseAllSalaryArgs) => {
  const getPayroll = useServerFn(getPayrollByMonth);

  return useQuery({
    queryKey: ["payroll", month, year],
    queryFn: () =>
      getPayroll({
        data: { month, year },
      }),
    enabled: !!month && !!year,
  });
};

export const useCurrentSalary = (empid: number | string) => {
  const fetchCurrentSalary = useServerFn(getCurrentSalary);
  return useQuery({
    queryKey: ["current-salary", "emp", empid],
    queryFn: () => fetchCurrentSalary({ data: { empid } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useHistorySalary = (empid: number | string) => {
  const fetchHistorySalary = useServerFn(getHistorySalary);
  return useQuery({
    queryKey: ["History-salary", "emp", empid],
    queryFn: () => fetchHistorySalary({ data: { empid } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useSalaryById = (salaryId: number | string) => {
  const fetchSalaryById = useServerFn(getSalaryById);
  return useQuery({
    queryKey: ["salary-by-id", "salary", salaryId],
    queryFn: () => fetchSalaryById({ data: { salaryId } }),
    enabled: !!salaryId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useGeneratePayrollJson = () => {
  const generatePayroll = useServerFn(generatePayrollJson);

  return useMutation({
    mutationFn: (payload: any) =>
      generatePayroll({
        data: payload,
      }),

    onSuccess: () => {
      notify.success("Payroll generated successfully");
    },

    onError: (error: any) => {
      notify.error(error?.message || "Payroll generation failed");
    },
  });
};

export const useSendSalarySlipToMailId = () => {
  const queryClient = useQueryClient();
  const sendSalarySlipMail = useServerFn(sendSalarySlipToMailId);

  return useMutation({
    mutationFn: (payload: any) =>
      sendSalarySlipMail({
        data: payload,
      }),

    onSuccess: (_data, variables) => {
      notify.success("Send Salary Slip successfully");
      queryClient.invalidateQueries({
        queryKey: ["mail-send-status", "salary", variables.salaryId],
      });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to Send Salary Slip");
    },
  });
};

export const useGetMailStatus = (salaryId: number | string) => {
  const fetchGetMailStatus = useServerFn(getMailSendStatus);
  return useQuery({
    queryKey: ["mail-send-status", "salary", salaryId],
    queryFn: () => fetchGetMailStatus({ data: { salaryId } }),
    enabled: !!salaryId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useGetMySalaryEmpOnly = () => {
  const fetchGetMySalaryEmpOnly = useServerFn(getMySalaryEmpOnly);
  return useQuery({
    queryKey: ["salary-list-only-emp"],
    queryFn: () => fetchGetMySalaryEmpOnly(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useSalaryStructureV2 = () => {
  const queryClient = useQueryClient();
  const saveSalaryv2 = useServerFn(createSalaryStructureV2);

  return useMutation({
    mutationFn: (payload: any) =>
      saveSalaryv2({
        data: payload,
      }),

    onSuccess: () => {
      notify.success("Salary structure saved successfully");
      queryClient.invalidateQueries({ queryKey: ["emp-list"] });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to save salary structure");
    },
  });
};

export const useCurrentSalaryV2 = (empid: number | string) => {
  const fetchCurrentSalaryV2 = useServerFn(getCurrentSalaryV2);

  return useQuery({
    queryKey: ["current-salary-v2", Number(empid)],

    queryFn: () =>
      fetchCurrentSalaryV2({
        data: { empid },
      }),

    enabled: !!empid,

    staleTime: 0,

    gcTime: 0,

    retry: 1,
  });
};

export const useHistorySalaryV2 = (empid: number | string) => {
  const fetchHistorySalaryV2 = useServerFn(getHistorySalaryV2);

  return useQuery({
    queryKey: ["history-salary-v2", Number(empid)],

    queryFn: () =>
      fetchHistorySalaryV2({
        data: { empid },
      }),

    enabled: !!empid,

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
};

export const useGeneratePayrollJsonV2 = () => {
  const generatePayrollV2 = useServerFn(generatePayrollJsonV2);

  return useMutation({
    mutationFn: (payload: any) =>
      generatePayrollV2({
        data: payload,
      }),

    onSuccess: () => {
      notify.success("Payroll generated successfully");
    },

    onError: (error: any) => {
      notify.error(error?.message || "Payroll generation failed");
    },
  });
};

export const useAllSalaryV2 = ({ month, year }: UseAllSalaryArgs) => {
  const getPayrollV2 = useServerFn(getPayrollByMonthV2);

  return useQuery({
    queryKey: ["payroll", month, year],
    queryFn: () =>
      getPayrollV2({
        data: { month, year },
      }),
    enabled: !!month && !!year,
  });
};

export const useGetMailStatusV2 = (salaryId: number | string) => {
  const fetchGetMailStatus = useServerFn(getMailSendStatusV2);
  return useQuery({
    queryKey: ["mail-send-status", "salary", salaryId],
    queryFn: () => fetchGetMailStatus({ data: { salaryId } }),
    enabled: !!salaryId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useSalaryByIdV2 = (salaryId: number | string) => {
  const fetchSalaryByIdV2 = useServerFn(getSalaryByIdV2);
  return useQuery({
    queryKey: ["salary-by-id", "salary", salaryId],
    queryFn: () => fetchSalaryByIdV2({ data: { salaryId } }),
    enabled: !!salaryId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useSendSalarySlipToMailIdV2 = () => {
  const queryClient = useQueryClient();
  const sendSalarySlipMailV2 = useServerFn(sendSalarySlipToMailIdV2);

  return useMutation({
    mutationFn: (payload: any) =>
      sendSalarySlipMailV2({
        data: payload,
      }),

    onSuccess: (_data, variables) => {
      notify.success("Send Salary Slip successfully");
      queryClient.invalidateQueries({
        queryKey: ["mail-send-status", "salary", variables.salaryId],
      });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to Send Salary Slip");
    },
  });
};

export const useEmpSelfCurrentSalaryV2 = () => {
  const fetchEmpSelfCurrentSalaryV2 = useServerFn(
    getEmpSelfViewCurrentSalaryV2,
  );

  return useQuery({
    queryKey: ["emp-self-current-salary-v2"],
    queryFn: () => fetchEmpSelfCurrentSalaryV2(),
    staleTime: 0,
    gcTime: 0,
    retry: 1,
  });
};

export const useGetMySalaryEmpOnlyV2 = () => {
  const fetchGetMySalaryEmpOnlyV2 = useServerFn(getMySalaryEmpOnlyV2);
  return useQuery({
    queryKey: ["salary-list-only-emp-v2"],
    queryFn: () => fetchGetMySalaryEmpOnlyV2(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};