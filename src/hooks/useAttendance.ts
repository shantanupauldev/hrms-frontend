import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  getAllAttendance,
  getAttendanceById,
  getAttendanceByOnlyEmpId,
  getCompanyAttendanceAnalytics,
  getEmployeeAttendanceGraph,
  getMonthlyAttendanceGrid,
  getMonthlyAttendanceSummary,
  getTeamAttendance,
  getTeamDailyAttendance,
  getTeamMonthlyDetail,
  getTodayAttendance,
  submitWfhTask,
} from "@/serverActions/attendanceAction";
import type { GetAllAttendanceParams } from "@/serverActions/attendanceAction";
import { notify } from "@/lib/notify";
import { axiosApi } from "@/lib/axios";

// Clock-in/out go straight from the browser so the API sees the employee's own
// IP for the office-network check; a server function would send the SSR host's IP.
const postAttendance = async (path: string, payload: object, fallback: string) => {
  try {
    const res = await axiosApi.post(path, payload);
    return res.data;
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || error?.message || fallback);
  }
};

export const useClockIn = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: {
      employeeId: number;
      location?: string;
      latitude?:number;
      longitude?:number;
    }) => {
      if (!payload.latitude || !payload.longitude) throw new Error("Location is required");
      return postAttendance("/attendance/clock-in", payload, "Clock-in failed");
    },

    onSuccess: async (_, variables) => {
      notify.success("Clock-in successful");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["today-attendance", "empid", variables.employeeId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["all-attendance"],
          exact: false,
        }),

         queryClient.invalidateQueries({
          queryKey: ["attendance-list-by-emp", "empid", variables.employeeId],
        }),
      ]);
    },

    onError: (error: any) => {
      notify.error(error?.message || "Clock-in failed");
    },
  });
};

export const useClockOut = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { employeeId: number; latitude?:number;
      longitude?:number; dailyUpdate: string; }) => {
      if (!payload.latitude || !payload.longitude) throw new Error("Location is required");
      if (!payload.dailyUpdate?.trim()) throw new Error("A daily task update is required to clock out");
      if (payload.dailyUpdate.trim().length < 100) throw new Error("Daily task update must be at least 100 characters");
      return postAttendance("/attendance/clock-out", payload, "Clock-out failed");
    },

    onSuccess: async (_, variables) => {
      notify.success("Clock-out successful");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["today-attendance", "empid", variables.employeeId],
        }),

        queryClient.invalidateQueries({
          queryKey: ["all-attendance","attendance-list-by-emp"],
        }),

         queryClient.invalidateQueries({
          queryKey: ["attendance-list-by-emp", "empid", variables.employeeId],
        }),
      ]);
    },

    onError: (error: any) => {
      notify.error(error?.message || "Clock-out failed");
    },
  });
};

export const useSubmitWfhTask = () => {
  const queryClient = useQueryClient();
  const submitWfhTaskFn = useServerFn(submitWfhTask);

  return useMutation({
    mutationFn: (payload: { employeeId: number; dailyUpdate: string }) =>
      submitWfhTaskFn({ data: payload }),

    onSuccess: async (_, variables) => {
      notify.success("Task submitted — status updated to Present");

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["today-attendance", "empid", variables.employeeId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["all-attendance"],
          exact: false,
        }),
        queryClient.invalidateQueries({
          queryKey: ["attendance-list-by-emp", variables.employeeId],
          exact: false,
        }),
      ]);
    },

    onError: (error: any) => {
      notify.error(error?.message || "Task submission failed");
    },
  });
};

export const useTodayAttendance = (empid: any) => {
  const fetchTodayAttendance = useServerFn(getTodayAttendance);

  return useQuery({
    queryKey: ["today-attendance", "empid", empid],
    queryFn: () => fetchTodayAttendance({ data: { empid } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useCompanyAttendanceAnalytics = (month: number, year: number) => {
  const fetchCompanyAnalytics = useServerFn(getCompanyAttendanceAnalytics);

  return useQuery({
    queryKey: ["company-attendance-analytics", month, year],
    queryFn: () => fetchCompanyAnalytics({ data: { month, year } }),
    enabled: !!month && !!year,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useMonthlyAttendanceGrid = (month: number, year: number) => {
  const fetchGrid = useServerFn(getMonthlyAttendanceGrid);

  return useQuery({
    queryKey: ["monthly-attendance-grid", month, year],
    queryFn: () => fetchGrid({ data: { month, year } }),
    enabled: !!month && !!year,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useAttendanceByEmpId = (
  empid: any,
  month?: number,
  year?: number,
) => {
  const fetchAttendanceByEmpId = useServerFn(getAttendanceById);

  return useQuery({
    queryKey: ["attendance-list-by-emp", empid, month, year],
    queryFn: () => fetchAttendanceByEmpId({ data: { empid, month, year } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useAttendanceByEmpIdOnlyAdmin = (
  empid: any,
  month?: number,
  year?: number,
) => {
  const fetchAttendanceByEmpIdOnlyAdmin = useServerFn(getAttendanceByOnlyEmpId);

  return useQuery({
    queryKey: ["AttendanceByEmpIdOnlyAdmin", empid, month, year],
    queryFn: () => fetchAttendanceByEmpIdOnlyAdmin({ data: { empid, month, year } }),
    enabled: !!empid,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useAllAttendance = (
  filters: GetAllAttendanceParams = {},
) => {
  const fetchAllAttendance = useServerFn(getAllAttendance);

  return useQuery({
    queryKey: ["all-attendance", filters],
    queryFn: () =>
      fetchAllAttendance({
        data: filters,
      }),
    staleTime: 1000 * 60 * 5,
    retry: 1,
    placeholderData: (previousData) => previousData,
  });
};

export const useMonthlyAttendanceSummary = (
  empid: any,
  month: number,
  year: number,
) => {
  const fetchMonthlySummary = useServerFn(getMonthlyAttendanceSummary);

  return useQuery({
    queryKey: ["monthly-attendance-summary", empid, month, year],
    queryFn: () => fetchMonthlySummary({ data: { empid, month, year } }),
    enabled: !!empid && !!month && !!year,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useTeamMonthlyDetail = (
  managerId: any,
  month?: number,
  year?: number,
) => {
  const fetch = useServerFn(getTeamMonthlyDetail);
  return useQuery({
    queryKey: ["team-monthly-detail", managerId, month, year],
    queryFn: () => fetch({ data: { managerId, month, year } }),
    enabled: !!managerId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useTeamDailyAttendance = (managerId: any, date?: string) => {
  const fetchTeamDaily = useServerFn(getTeamDailyAttendance);

  return useQuery({
    queryKey: ["team-daily-attendance", managerId, date],
    queryFn: () => fetchTeamDaily({ data: { managerId, date } }),
    enabled: !!managerId,
    staleTime: 1000 * 60 * 2,
    retry: 1,
  });
};

export const useTeamAttendance = (
  managerId: any,
  month?: number,
  year?: number,
) => {
  const fetchTeamAttendance = useServerFn(getTeamAttendance);

  return useQuery({
    queryKey: ["team-attendance", managerId, month, year],
    queryFn: () => fetchTeamAttendance({ data: { managerId, month, year } }),
    enabled: !!managerId,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export const useEmployeeAttendanceGraph = (
  employeeId: number | undefined,
  month: number,
  year: number,
) => {
  const fetchGraph = useServerFn(getEmployeeAttendanceGraph);

  return useQuery({
    queryKey: ["employee-attendance-graph", employeeId, month, year],
    queryFn: () =>
      fetchGraph({ data: { employeeId: employeeId!, month, year } }),
    enabled: !!employeeId && !!month && !!year,
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
};

export type { GetAllAttendanceParams };
