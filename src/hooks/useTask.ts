import { taskKeys } from "@/queryKeys/queryKeys";
import { TaskService } from "@/services/taskService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useCreateTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: TaskService.createTask,

    onSuccess: () => {
      toast.success("Task created successfully");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },

    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Create failed");
    },
  });
};

export const useManagerDashboard = () => {
  return useQuery({
    queryKey: taskKeys.dashboard,
    queryFn: TaskService.getManagerDashboard,
  });
};

export const useMyTasks = () => {
  return useQuery({
    queryKey: taskKeys.my,
    queryFn: TaskService.getMyTasks,
    staleTime: 1000 * 60 * 3,
  });
};

export const useAllTask = () => {
  return useQuery({
    queryKey: taskKeys.allTask,
    queryFn: TaskService.getAllTask,
    staleTime: 1000 * 60 * 3,
  });
};

export const usePostTaskComment = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: any) =>
      TaskService.postTaskComment(taskId, payload),

    onSuccess: () => {
      toast.success("Comment added");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },

    onError: () => toast.error("Comment failed"),
  });
};

export const useUpdateTaskStatus = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, status }: any) =>
      TaskService.updateTaskStatus(taskId, { status }),

    onSuccess: () => {
      toast.success("Status updated");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
};

export const useAcceptTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: any) =>
      TaskService.acceptTask(taskId, payload),

    onSuccess: () => {
      toast.success("Task accepted");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
};

export const useRejectTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: any) =>
      TaskService.rejectTask(taskId, payload),

    onSuccess: () => {
      toast.success("Task rejected");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
};

export const useDelayTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: any) =>
      TaskService.delayTask(taskId, payload),

    onSuccess: () => {
      toast.success("Delay requested");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
};

export const useDeleteTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: TaskService.deleteTask,

    onSuccess: () => {
      toast.success("Task deleted");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },

    onError: (err: any) =>
      toast.error(err?.response?.data?.message || "Delete failed"),
  });
};

export const useReviewTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: any) =>
      TaskService.reviewTask(taskId, payload),

    onSuccess: () => {
      toast.success("Task reviewed");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
};

export const useReopenTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (taskId: number) => TaskService.reopenTask(taskId),

    onSuccess: () => {
      toast.success("Task reopened");

      qc.invalidateQueries({
        queryKey: taskKeys.all,
      });
    },
  });
};

export const useCreateSubtask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({
      taskId,
      payload,
    }: {
      taskId: number;
      payload: { title: string };
    }) => TaskService.createSubtask(taskId, payload),

    onSuccess: () => {
      toast.success("Subtask created");

      qc.invalidateQueries({
        queryKey: ["tasks"],
      });
    },

    onError: () => toast.error("Subtask failed"),
  });
};

export const useCompleteSubtask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: TaskService.completeSubtask,

    onSuccess: () => {
      toast.success("Subtask completed");

      qc.invalidateQueries({ queryKey: ["my-tasks"] });
      qc.invalidateQueries({ queryKey: ["all-task"] });
      qc.invalidateQueries({ queryKey: ["manager-dashboard"] });
    },

    onError: () => toast.error("Failed to complete subtask"),
  });
};

export const useUsers = () => {
  return useQuery({
    queryKey: ["users"],
    queryFn: TaskService.getUsers,
  });
};

export const useEmployeeAnalytics = (empId?: number) => {
  return useQuery({
    queryKey: ["employee-analytics", empId],
    queryFn: () => TaskService.getEmployeeAnalytics(empId!),
    enabled: !!empId,
  });
};

export const useUpdateTask = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: { taskId: number; payload: any }) =>
      TaskService.updateTask(taskId, payload),

    onSuccess: () => {
      toast.success("Task Updated");

      qc.invalidateQueries({ queryKey: ["all-task"] });
      qc.invalidateQueries({ queryKey: ["my-tasks"] });
      qc.invalidateQueries({ queryKey: taskKeys.allTask });
    },
  });
};

export const useEmployeeReview = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: { taskId: number; payload: any }) =>
      TaskService.createEmployeeReview(taskId, payload),

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my-tasks"] });
      qc.invalidateQueries({ queryKey: ["all-tasks"] });
    },
  });
};

export const useManagerReview = () => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ taskId, payload }: { taskId: number; payload: any }) =>
      TaskService.createManagerReview(taskId, payload),

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["all-tasks"] });
      qc.invalidateQueries({ queryKey: ["my-tasks"] });
    },
  });
};
