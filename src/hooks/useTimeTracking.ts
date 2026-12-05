import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    startTimeTracking,
    stopTimeTracking,
    getMyTrackings,
    manualTimeTracking,
    toggleTaskTimer,
} from "@/services/timeTrackingService";
import toast from "react-hot-toast";
import { queryClient } from "@/lib/react-query";

export const useMyTrackings = () => {
    return useQuery({
        queryKey: ["my-trackings"],
        queryFn: getMyTrackings,
        refetchInterval: 4000,
    });
};

export const useStartTracking = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: startTimeTracking,

    onSuccess: () => {
      toast.success("Tracking Started");
      qc.invalidateQueries({ queryKey: ["my-trackings"] });
      qc.invalidateQueries({ queryKey: ["my-tasks"] });
    },

    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || "Failed to start tracking"
      );
    },
  });
};

export const useStopTracking = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: stopTimeTracking,
        onSuccess: () => {
            toast.success("Tracking Stopped");
            qc.invalidateQueries({ queryKey: ["my-trackings"] });
        },
    });
};

export const useManualTracking = () => {
    const qc = useQueryClient();

    return useMutation({
        mutationFn: ({
            taskId,
            minutes,
        }: {
            taskId: number;
            minutes: number;
        }) => manualTimeTracking(taskId, minutes),
        onSuccess: () => {
            toast.success("Manual time added");
            qc.invalidateQueries({ queryKey: ["my-trackings"] });
        },
    });
};

export const useToggleTracking = () => {
  return useMutation({
    mutationFn: toggleTaskTimer,

    onSuccess: (res) => {
      toast.success(res.message);

      queryClient.invalidateQueries({
        queryKey: ["my-trackings"],
      });

      queryClient.invalidateQueries({
        queryKey: ["my-tasks"],
      });
    },

    onError: (err: any) => {
      toast.error(
        err?.response?.data?.message || "Timer action failed",
      );
    },
  });
};