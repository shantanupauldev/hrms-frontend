import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import type { DailyUpdateFilter } from "@/serverActions/dailyUpdatesAction";
import {
  getAllDailyUpdates,
  getMyDailyUpdates,
  getTeamDailyUpdates,
} from "@/serverActions/dailyUpdatesAction";
import { DailyUpdatesService } from "@/services/dailyUpdatesService";
import { notify } from "@/lib/notify";

const invalidateAllDailyUpdateLists = (queryClient: ReturnType<typeof useQueryClient>) => {
  queryClient.invalidateQueries({ queryKey: ["my-daily-updates"] });
  queryClient.invalidateQueries({ queryKey: ["team-daily-updates"] });
  queryClient.invalidateQueries({ queryKey: ["all-daily-updates"] });
};

export const useMyDailyUpdates = (employeeId: number | undefined, filter: DailyUpdateFilter) => {
  const fetchFn = useServerFn(getMyDailyUpdates);

  return useQuery({
    queryKey: ["my-daily-updates", employeeId, filter],
    queryFn: () => fetchFn({ data: { employeeId: employeeId!, filter } }),
    enabled: !!employeeId,
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

export const useTeamDailyUpdates = (managerId: number | undefined, filter: DailyUpdateFilter) => {
  const fetchFn = useServerFn(getTeamDailyUpdates);

  return useQuery({
    queryKey: ["team-daily-updates", managerId, filter],
    queryFn: () => fetchFn({ data: { managerId: managerId!, filter } }),
    enabled: !!managerId,
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

export const useAllDailyUpdates = (filter: DailyUpdateFilter) => {
  const fetchFn = useServerFn(getAllDailyUpdates);

  return useQuery({
    queryKey: ["all-daily-updates", filter],
    queryFn: () => fetchFn({ data: { filter } }),
    staleTime: 1000 * 60 * 2,
    placeholderData: (prev) => prev,
  });
};

export const useUpdateDailyUpdate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, employeeId, dailyUpdate }: { id: number; employeeId: number; dailyUpdate: string }) =>
      DailyUpdatesService.update(id, employeeId, dailyUpdate),
    onSuccess: () => {
      notify.success("Daily update saved");
      invalidateAllDailyUpdateLists(queryClient);
    },
    onError: (error: any) => {
      notify.error(error?.response?.data?.message || error?.message || "Failed to update daily update");
    },
  });
};

export const useDeleteDailyUpdate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, employeeId }: { id: number; employeeId: number }) =>
      DailyUpdatesService.delete(id, employeeId),
    onSuccess: () => {
      notify.success("Daily update deleted");
      invalidateAllDailyUpdateLists(queryClient);
    },
    onError: (error: any) => {
      notify.error(error?.response?.data?.message || error?.message || "Failed to delete daily update");
    },
  });
};
