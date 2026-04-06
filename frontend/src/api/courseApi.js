import api from "./axios";

// ── Public ────────────────────────────────────────────────
export const getAllCourses   = ()     => api.get("/courses");
export const getSingleCourse = (id)  => api.get(`/course/${id}`);

// ── User (protected) ──────────────────────────────────────
export const getMyCourses       = ()     => api.get("/my-courses");
export const getCourseLectures  = (id)   => api.get(`/course/${id}/lectures`);

// ── Admin — Courses ───────────────────────────────────────
export const createCourse    = (fd)      => api.post("/admin/course", fd);
export const updateCourse    = (id, fd)  => api.put(`/admin/course/${id}`, fd);
export const deleteCourse    = (id)      => api.delete(`/admin/course/${id}`);
export const getAdminCourses = ()        => api.get("/admin/courses");

// ── Admin — Lectures ──────────────────────────────────────
export const addLecture          = (cid, fd) => api.post(`/admin/course/${cid}/lecture`, fd);
export const getLecturesByCourse = (cid)     => api.get(`/admin/course/${cid}/lectures`);
export const deleteLecture       = (id)      => api.delete(`/admin/lecture/${id}`);
