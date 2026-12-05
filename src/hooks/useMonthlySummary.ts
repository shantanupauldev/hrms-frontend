import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  getAllEmployeeConfigs,
  getAllLogs,
  getFailedLogs,
  getGlobalConfig,
} from "@/serverActions/monthlySummaryActions";
import { MonthlySummaryService } from "@/services/monthlySummaryService";
import { notify } from "@/lib/notify";

export const useGlobalConfig = () => {
  const fetch = useServerFn(getGlobalConfig);
  return useQuery({
    queryKey: ["monthly-summary-global-config"],
    queryFn: () => fetch(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useAllEmployeeConfigs = () => {
  const fetch = useServerFn(getAllEmployeeConfigs);
  return useQuery({
    queryKey: ["monthly-summary-employee-configs"],
    queryFn: () => fetch(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useUpdateGlobalConfig = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { enabled?: boolean; extraCcEmails?: string[] }) =>
      MonthlySummaryService.updateGlobalConfig(data),
    onSuccess: () => {
      notify.success("Global config updated");
      queryClient.invalidateQueries({
        queryKey: ["monthly-summary-global-config"],
      });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Update failed"),
  });
};

export const useToggleEmployeeConfig = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({
      employeeId,
      enabled,
    }: {
      employeeId: number;
      enabled: boolean;
    }) => MonthlySummaryService.toggleEmployeeConfig(employeeId, enabled),
    onSuccess: (_, { enabled }) => {
      notify.success(`Summary ${enabled ? "enabled" : "disabled"} for employee`);
      queryClient.invalidateQueries({
        queryKey: ["monthly-summary-employee-configs"],
      });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Toggle failed"),
  });
};

export const useTriggerSend = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: {
      employeeId?: number;
      month: number;
      year: number;
      force?: boolean;
    }) => MonthlySummaryService.triggerSend(payload),
    onSuccess: () => {
      notify.success("Summary email triggered successfully");
      queryClient.invalidateQueries({ queryKey: ["monthly-summary-logs"] });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Trigger failed"),
  });
};

export const useAllLogs = (employeeId?: number, month?: number, year?: number) => {
  const fetch = useServerFn(getAllLogs);
  return useQuery({
    queryKey: ["monthly-summary-logs", employeeId ?? "all", month ?? "all", year ?? "all"],
    queryFn: () => fetch({ data: { employeeId, month, year } }),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};

export const useFailedLogs = (month?: number, year?: number) => {
  const fetch = useServerFn(getFailedLogs);
  return useQuery({
    queryKey: ["monthly-summary-logs-failed", month ?? "all", year ?? "all"],
    queryFn: () => fetch({ data: { month, year } }),
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};

export const useDeleteLog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (logId: number) => MonthlySummaryService.deleteLog(logId),
    onSuccess: () => {
      notify.success("Log deleted");
      queryClient.invalidateQueries({ queryKey: ["monthly-summary-logs"] });
      queryClient.invalidateQueries({
        queryKey: ["monthly-summary-logs-failed"],
      });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Delete failed"),
  });
};
