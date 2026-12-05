import api from "@/lib/api";

export const startTimeTracking = async ({
  taskId,
  estimatedTime,
}: {
  taskId: number;
  estimatedTime: string;
}) => {
  const res = await api.post("/time-tracking/start", {
    taskId,
    estimatedTime,
  });

  return res.data;
};

export const stopTimeTracking = async (taskId: number) => {
    const res = await api.patch(`/time-tracking/stop/task/${taskId}`);
    return res.data;
};

export const getMyTrackings = async () => {
    const res = await api.get("/time-tracking/my");
    return res.data;
};

export const manualTimeTracking = async (
    taskId: number,
    minutes: number
) => {
    const res = await api.post("/time-tracking/manual", {
        taskId,
        minutes,
    });
    return res.data;
};

export const toggleTaskTimer = async (taskId: number) => {
    const { data } = await api.patch(
      `/time-tracking/toggle/task/${taskId}`,
    );
    return data;
  };
