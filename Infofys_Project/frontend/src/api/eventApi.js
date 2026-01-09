import api from "../api/axios"; // ✅ SAME axios used everywhere



export const getMyEvents = async () => {
  const res = await api.get("/event/my-events");
  return res.data;
};

export const createEvent = async (eventData) => {
  return api.post("/event/create", eventData);
};

export const updateEvent = async (payload) => {
  return api.put("/event/update", payload);
};

export const deleteEvent = async (eventId) => {
  return api.delete(`/event/delete/${eventId}`);
};

export const getEventRegistrations = async (eventId) => {
  const res = await api.get(`/event/${eventId}/registrations`);
  return res.data;
};

export const getRegistrations = async (eventId) => {
  const res = await api.get(`/event/${eventId}/registrations`);
  return res.data;
};

export const checkInVolunteer = async (payload) => {
  return api.post("/event/checkin", payload);
};

export const getParticipants = async (eventId) => {
  const res = await api.get(`/event/${eventId}/participants`);
  return res.data;
};

export const getUpcomingEvents = () =>
  api.get("/event/list/UPCOMING");

export const getOngoingEvents = () =>
  api.get("/event/list/ONGOING");

export const getCompletedEvents = () =>
  api.get("/event/list/COMPLETED");


export const registerEvent = (eventId) =>
  api.post("/event/register", { eventId });

export const unregisterEvent = (eventId) =>
  api.post("/event/unregister", { eventId });



export const getMyRegisteredEvents = () =>
  api.get("/event/my-registrations");

export const getMyProfile = async () => {
  const res = await api.get("/user/me");
  return res.data;
};


export const getEventAnalytics = async (eventId) => {
  const res = await api.get(`/event/${eventId}/analytics`);
  return res.data;
};

export const getPublicEventAnalytics = async (eventId) => {
  const res = await api.get(`/event/${eventId}/analytics/public`);
  return res.data;
};



/**
 * Update logged-in user's profile
 */
export const updateMyProfile = async (payload) => {
  const res = await api.put("/user/update", payload);
  return res.data;
};


export const getEventDetails = async (eventId) => {
  const res = await api.get(`/event/details/${eventId}`);
  return res.data;
};


export const getEventDailyTrend = async (eventId) => {
  const res = await api.get(`/event/${eventId}/analytics/daily`);
  return res.data;
};
