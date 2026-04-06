import express from "express";
import {
  createCourse, getAdminCourses, updateCourse, deleteCourse,
  addLecture, getLecturesByCourse, deleteLecture,
  addLiveClass, getLiveClasses, deleteLiveClass,
  getAllUsers, deleteUser,
  getAllStats,
} from "../controllers/admin.controller.js";
import { isAuth, isAdmin } from "../middleware/authMiddleware.js";
import { uploadfiles } from "../middleware/multer.js";

const router = express.Router();

// All admin routes require auth + admin role
router.use(isAuth, isAdmin);

// Courses
router.post("/course", uploadfiles, createCourse);
router.get("/courses", getAdminCourses);
router.put("/course/:id", uploadfiles, updateCourse);
router.delete("/course/:id", deleteCourse);

// Lectures
router.post("/course/:id/lecture", uploadfiles, addLecture);
router.get("/course/:id/lectures", getLecturesByCourse);
router.delete("/lecture/:id", deleteLecture);

// Live Classes
router.put("/lecture/:id/live", addLiveClass);
router.get("/live-classes", getLiveClasses);
router.delete("/live-classes/:id", deleteLiveClass);

// Users
router.get("/users", getAllUsers);
router.delete("/user/:id", deleteUser);

// Stats
router.get("/stats", getAllStats);

export default router;
