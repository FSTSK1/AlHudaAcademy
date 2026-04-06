import express from "express";
import {
  getAllCourses, getSingleCourse,
  fetchLectures, getMyCourses,
} from "../controllers/course.controller.js";
import { isAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/courses",              getAllCourses);
router.get("/course/:id",           getSingleCourse);
router.get("/course/:id/lectures",  isAuth, fetchLectures);
router.get("/my-courses",           isAuth, getMyCourses);

export default router;
