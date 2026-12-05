import { useServerFn } from "@tanstack/react-start";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/lib/notify";
import {
  applyLeaves,
  getAdminLeaveHistory,
  getAllApplyLeaves,
  getCarryForwardHistory,
  getLeaveBalanceSummary,
  getLeavesHistory,
  getMyAllLeaves,
  getMyLeavesBalance,
  getOnLeaveTodayAndTomorrow,
  getTeamLeaves,
} from "@/serverActions/leaveActions";
import { LeaveService } from "@/services/LeaveService";

export const useApplyLeaves = () => {
  const queryClient = useQueryClient();
  const applyLeaveFn = useServerFn(applyLeaves);

  return useMutation({
    mutationFn: (payload: any) => applyLeaveFn({ data: payload }),

    onSuccess: () => {
      notify.success("Leave applied successfully");
      queryClient.invalidateQueries({ queryKey: ["get-my-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["my-all-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["all-my-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["leaves-history"] });
      queryClient.invalidateQueries({ queryKey: ["admin-leave-history"] });
      queryClient.invalidateQueries({ queryKey: ["emp-leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["on-leave-today-tomorrow"] });
    },

    onError: (error: any) => {
      notify.error(error?.message || "Failed to apply leave");
    },
  });
};

export const useGetMyleaveBalance = (empid: any) => {
  const fetchMyLeaveBalance = useServerFn(getMyLeavesBalance);
  return useQuery({
    queryKey: ["get-my-leaves", "empid", empid],
    queryFn: () => fetchMyLeaveBalance({ data: { empid } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};
export const useGetMyAllleave = ({
  empid,
  page,
  limit,
  search,
  status,
}: {
  empid: any;
  page: number;
  limit: number;
  search: string;
  status: string;
}) => {
  const fetchMyAllLeave = useServerFn(getMyAllLeaves);

  return useQuery({
    queryKey: ["my-all-leaves", empid, page, limit, search, status],

    queryFn: () =>
      fetchMyAllLeave({
        data: {
          empid,
          page,
          limit,
          search,
          status,
        },
      }),

    enabled: !!empid,

    staleTime: 1000 * 60 * 5,

    retry: 1,

    placeholderData: (prev) => prev,
  });
};
export const useGetLeaveHistory = ({
  empid,
  page,
  limit,
  status,
  search,
}: {
  empid: any;
  page: number;
  limit: number;
  status: string;
  search: string;
}) => {
  const fetchMyLeaveHistory = useServerFn(getLeavesHistory);

  return useQuery({
    queryKey: ["leaves-history", empid, page, limit, status, search],

    queryFn: () =>
      fetchMyLeaveHistory({
        data: {
          empid,
          page,
          limit,
          status,
          search,
        },
      }),

    enabled: !!empid,

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
};

export const useCarryForwardHistory = ({
  empid,
  page = 1,
  limit = 12,
}: {
  empid: any;
  page?: number;
  limit?: number;
}) => {
  const fetchHistory = useServerFn(getCarryForwardHistory);

  return useQuery({
    queryKey: ["carry-forward-history", empid, page, limit],

    queryFn: () =>
      fetchHistory({
        data: { empid, page, limit },
      }),

    enabled: !!empid,

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
};

export const useMyTeamLeaves = (managerID: any) => {
  const fetchMyTeamLeaves = useServerFn(getTeamLeaves);
  return useQuery({
    queryKey: ["leaves-history", "managerID", managerID],
    queryFn: () => fetchMyTeamLeaves({ data: { managerID } }),
    enabled: !!managerID,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};
export const useApplyAllLeaves = ({
  page,
  limit,
  search,
  status,
}: {
  page: number;
  limit: number;
  search: string;
  status: string;
}) => {
  const fetchApplyAllLeaves = useServerFn(getAllApplyLeaves);

  return useQuery({
    queryKey: ["all-my-leaves", page, limit, search, status],

    queryFn: () =>
      fetchApplyAllLeaves({
        data: {
          page,
          limit,
          search,
          status,
        },
      }),

    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};
export const useLeaveBalanceSummary = (empid: any) => {
  const fetchLeaveBalanceSummary = useServerFn(getLeaveBalanceSummary);
  return useQuery({
    queryKey: ["emp-leave-balance", "empid", empid],
    queryFn: () => fetchLeaveBalanceSummary({ data: { empid } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useDeleteLeave = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => LeaveService.DeleteLeaves(id),

    onSuccess: () => {
      notify.success("Leave deleted successfully");

      queryClient.invalidateQueries({ queryKey: ["get-my-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["my-all-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["all-my-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["leaves-history"] });
      queryClient.invalidateQueries({ queryKey: ["admin-leave-history"] });
      queryClient.invalidateQueries({ queryKey: ["emp-leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["on-leave-today-tomorrow"] });
    },

    onError: (error: any) => {
      notify.error(error?.response?.data?.message || "Failed to delete leave");
    },
  });
};
export const useCancelLeave = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => LeaveService.CancelLeave(id),

    onSuccess: () => {
      notify.success("Leave cancelled successfully");

      queryClient.invalidateQueries({ queryKey: ["get-my-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["my-all-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["all-my-leaves"] });
      queryClient.invalidateQueries({ queryKey: ["leaves-history"] });
      queryClient.invalidateQueries({ queryKey: ["admin-leave-history"] });
      queryClient.invalidateQueries({ queryKey: ["emp-leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["on-leave-today-tomorrow"] });
    },

    onError: (error: any) => {
      notify.error(error?.response?.data?.message || "Failed to cancel leave");
    },
  });
};

export const useSyncAllBalances = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => LeaveService.syncAllBalances(),

    onSuccess: (data: any) => {
      notify.success(
        `Balances synced — ${data.created} created, ${data.updated} updated`
      );
      queryClient.invalidateQueries({ queryKey: ["leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["emp-leave-balance"] });
    },

    onError: (error: any) => {
      notify.error(error?.response?.data?.message || "Failed to sync balances");
    },
  });
};

export const useAdminLeaveHistory = ({
  empid,
  page = 1,
  limit = 10,
  status = "ALL",
  leaveType = "ALL",
}: {
  empid: any;
  page?: number;
  limit?: number;
  status?: string;
  leaveType?: string;
}) => {
  const fetchHistory =
    useServerFn(getAdminLeaveHistory);

  return useQuery({
    queryKey: [
      "admin-leave-history",
      empid,
      page,
      limit,
      status,
      leaveType,
    ],

    queryFn: () =>
      fetchHistory({
        data: {
          empid,
          page,
          limit,
          status,
          leaveType,
        },
      }),

    enabled: !!empid,

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
};

export const useOnLeaveTodayAndTomorrow = () => {
  const fetchOnLeave = useServerFn(getOnLeaveTodayAndTomorrow);

  return useQuery({
    queryKey: ["on-leave-today-tomorrow"],

    queryFn: () => fetchOnLeave(),

    staleTime: 1000 * 60 * 5,

    retry: 1,
  });
};