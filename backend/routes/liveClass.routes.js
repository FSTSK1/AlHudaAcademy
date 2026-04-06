import express from "express";
import {
  createLiveClass,
  updateLiveClass,
  deleteLiveClass,
  getAllLiveClasses,
  getUserLiveClasses,
} from "../controllers/liveClass.controller.js";
import { isAuth, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// User — get live classes for enrolled courses
router.get("/", isAuth, getUserLiveClasses);

// Admin — full CRUD
router.post("/",       isAuth, isAdmin, createLiveClass);
router.put("/:id",     isAuth, isAdmin, updateLiveClass);
router.delete("/:id",  isAuth, isAdmin, deleteLiveClass);
router.get("/admin",   isAuth, isAdmin, getAllLiveClasses);

export default router;
