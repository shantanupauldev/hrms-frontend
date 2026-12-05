import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  getErrorLogs,
  getErrorLog,
  type LogsFilter,
} from "@/serverActions/logsActions";
import { LogsService } from "@/services/logsService";
import { notify } from "@/lib/notify";

export const useErrorLogs = (filters?: LogsFilter) => {
  const fetchLogs = useServerFn(getErrorLogs);
  return useQuery({
    queryKey: ["error-logs", filters],
    queryFn: () => fetchLogs({ data: filters ?? {} }),
    staleTime: 1000 * 30,
    retry: 1,
    placeholderData: (prev) => prev,
  });
};

export const useErrorLog = (id: number) => {
  const fetchLog = useServerFn(getErrorLog);
  return useQuery({
    queryKey: ["error-log", id],
    queryFn: () => fetchLog({ data: { id } }),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};

export const useDeleteLog = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => LogsService.deleteOne(id),
    onSuccess: () => {
      notify.success("Log entry deleted");
      queryClient.invalidateQueries({ queryKey: ["error-logs"] });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Failed to delete log"),
  });
};

export const useDeleteAllLogs = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => LogsService.deleteAll(),
    onSuccess: () => {
      notify.success("All log entries cleared");
      queryClient.invalidateQueries({ queryKey: ["error-logs"] });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Failed to clear logs"),
  });
};

export const usePurgeLogs = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (days: number) => LogsService.purge(days),
    onSuccess: () => {
      notify.success("Old logs purged successfully");
      queryClient.invalidateQueries({ queryKey: ["error-logs"] });
    },
    onError: (err: any) =>
      notify.error(err?.response?.data?.message || "Failed to purge logs"),
  });
};
