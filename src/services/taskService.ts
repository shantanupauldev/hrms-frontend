import api from "@/lib/api";

export const TaskService = {
  createTask: async (payload: {
    title: string;
    description: string;
    priority: string;
    dueDate: string;
    assignedToId: number;
  }) => {
    const res = await api.post("/tasks", payload);
    return res.data;
  },

  getManagerDashboard: async () => {
    const res = await api.get("/tasks/manager-dashboard");
    return res.data;
  },
  getMyTasks: async () => {
    const res = await api.get("/tasks/my");
    return res.data;
  },

  postTaskComment: async (
    taskId: number,
    payload: {
      comment: string;
      delayReason?: string;
    },
  ) => {
    const res = await api.post(`/tasks/${taskId}/comment`, payload);
    return res.data;
  },

  updateTaskStatus: async (taskId: number, payload: { status: string }) => {
    const res = await api.patch(`/tasks/${taskId}/status`, payload);
    return res.data;
  },

  acceptTask: async (taskId: number, payload: { comment: string }) => {
    const res = await api.patch(`/tasks/${taskId}/accept`, payload);
    return res.data;
  },

  rejectTask: async (taskId: number, payload: { reason: string }) => {
    const res = await api.patch(`/tasks/${taskId}/reject`, payload);
    return res.data;
  },

  delayTask: async (
    taskId: number,
    payload: { reason: string; nextEstimate: string },
  ) => {
    const res = await api.patch(`/tasks/${taskId}/delay`, payload);
    return res.data;
  },

  getAllTask: async () => {
    const res = await api.get("/tasks/alltask");
    return res.data;
  },

  deleteTask: async (taskId: number) => {
    const res = await api.delete(`/tasks/${taskId}`);
    return res.data;
  },

  reviewTask: async (taskId: number, payload: any) => {
    const res = await api.patch(`/tasks/${taskId}/review`, payload);
    return res.data;
  },
  reopenTask: async (taskId: number) => {
    const res = await api.patch(`/tasks/${taskId}/reopen`);
    return res.data;
  },

  createSubtask: async (taskId: number, payload: { title: string }) => {
    const res = await api.post(`/tasks/${taskId}/subtask`, payload);
    return res.data;
  },

  completeSubtask: async (subtaskId: number) => {
    const res = await api.patch(`/tasks/subtask/${subtaskId}/complete`);
    return res.data;
  },

  getUsers: async () => {
    const res = await api.get("/users");
    return res.data;
  },

  getEmployeeAnalytics: async (employeeId: number) => {
    const res = await api.get(`/analytics/employee/${employeeId}`);
    return res.data;
  },
  updateTask: async (
    taskId: number,
    payload: {
      title?: string;
      description?: string;
      priority?: string;
    },
  ) => {
    const res = await api.patch(`/tasks/${taskId}`, payload);
    return res.data;
  },

  createEmployeeReview: async (
    taskId: number,
    payload: {
      techKnowledge: number;
      helpBehaviour: number;
      comment: string;
    },
  ) => {
    const res = await api.post(`/tasks/${taskId}/employee-review`, payload);
    return res.data;
  },

  createManagerReview: async (
    taskId: number,
    payload: {
      codingStructure: number;
      instructionFollow: number;
      techKnowledge: number;
      numberOfIssues: number;
      comment: string;
    },
  ) => {
    const res = await api.post(`/tasks/${taskId}/manager-review`, payload);
    return res.data;
  },
};
