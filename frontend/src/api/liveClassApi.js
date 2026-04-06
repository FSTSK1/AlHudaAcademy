import api from "./axios";

// User
export const getUserLiveClasses  = ()       => api.get("/live-class");

// Admin
export const getAdminLiveClasses = ()       => api.get("/live-class/admin");
export const createLiveClass     = (data)   => api.post("/live-class", data);
export const updateLiveClass     = (id, data) => api.put(`/live-class/${id}`, data);
export const deleteLiveClass     = (id)     => api.delete(`/live-class/${id}`);
