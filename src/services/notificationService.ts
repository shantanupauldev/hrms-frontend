import api from "@/lib/api";

export const getMyNotifications = async () => {
  const res = await api.get("/notifications/my");
  return res.data;
};

export const getUnreadCount = async () => {
  const res = await api.get("/notifications/unread-count");
  return res.data;
};

export const markRead = async (id: number) => {
  const res = await api.patch(`/notifications/${id}/read`);
  return res.data;
};

export const markAllRead = async () => {
  const res = await api.patch("/notifications/read-all");
  return res.data;
};

export const deleteNotification = async (id: number) => {
  const res = await api.delete(`/notifications/${id}`);
  return res.data;
};

export const deleteAllNotifications = async () => {
  const res = await api.delete("/notifications");
  return res.data;
};