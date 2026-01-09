import api from "./axios";

export const getMyNotifications = async () => {
  const res = await api.get("/notifications"); // ✅ FIXED
  return res.data;
};

export const markNotificationRead = (id) =>
  api.put(`/notifications/${id}/read`);
