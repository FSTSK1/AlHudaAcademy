import fs from "fs";
import { promisify } from "util";
import { Course } from "../models/course.model.js";
import Lecture from "../models/lecture.model.js";
import User from "../models/user.model.js";
import { Enrollment } from "../models/enrollment.model.js";
import { createZoomMeeting, deleteZoomMeeting } from "../utils/zoom.js";

const unlinkAsync = promisify(fs.unlink);

// ── COURSES ──────────────────────────────────────────────

export const createCourse = async (req, res) => {
  try {
    const { title, description, category, createdBy, duration, price } = req.body;

    if (!title || !description || !category || !createdBy || !duration || !price || !req.file)
      return res.status(400).json({ message: "All fields are required" });

    // Normalize to forward slashes so the path works as a URL segment on all OS
    const imagePath = `uploads/${req.file.filename}`;

    const course = await Course.create({
      title,
      description,
      category,
      createdBy,
      image: imagePath,
      duration,
      price,
    });

    res.status(201).json({ success: true, message: "Course created successfully", course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAdminCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const fields = ["title", "description", "category", "createdBy", "duration", "price"];
    fields.forEach((f) => { if (req.body[f] !== undefined) course[f] = req.body[f]; });

    if (req.file) {
      if (course.image && fs.existsSync(course.image)) await unlinkAsync(course.image).catch(() => {});
      course.image = `uploads/${req.file.filename}`;
    }

    await course.save();
    res.json({ success: true, message: "Course updated", course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const lectures = await Lecture.find({ course: course._id });
    await Promise.all(
      lectures.map(async (lec) => {
        if (lec.video && fs.existsSync(lec.video)) await unlinkAsync(lec.video).catch(() => {});
      })
    );

    if (course.image && fs.existsSync(course.image)) await unlinkAsync(course.image).catch(() => {});

    await Lecture.deleteMany({ course: course._id });
    await Enrollment.deleteMany({ course: course._id });
    await course.deleteOne();

    res.json({ success: true, message: "Course deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── LECTURES ─────────────────────────────────────────────

export const addLecture = async (req, res) => {
  try {
    const { title, description } = req.body;
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });

    const lecture = await Lecture.create({
      title, description,
      video: req.file?.path,
      course: course._id,
    });

    res.status(201).json({ success: true, message: "Lecture added", lecture });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLecturesByCourse = async (req, res) => {
  try {
    const lectures = await Lecture.find({ course: req.params.id }).select("title description createdAt");
    res.json({ success: true, lectures });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: "Lecture not found" });

    if (lecture.video && fs.existsSync(lecture.video))
      await unlinkAsync(lecture.video).catch(() => {});

    await lecture.deleteOne();
    res.json({ success: true, message: "Lecture deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── LIVE CLASSES ─────────────────────────────────────────

export const addLiveClass = async (req, res) => {
  try {
    const { startTime, endTime, link, batch } = req.body;

    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: "Lecture not found" });

    let liveLink = link;
    let zoomMeetingId;

    if (!liveLink) {
      const zoom = await createZoomMeeting(startTime);
      liveLink = zoom?.join_url;
      zoomMeetingId = zoom?.id;
    }

    lecture.liveClass = { link: liveLink, startTime, endTime, batch, zoomMeetingId };
    await lecture.save();

    res.json({ success: true, message: "Live class scheduled", lecture });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLiveClasses = async (req, res) => {
  try {
    const lectures = await Lecture.find({ "liveClass.link": { $exists: true, $ne: null } })
      .populate("course", "title")
      .sort({ "liveClass.startTime": 1 });

    const classes = lectures.map((lec) => ({
      _id: lec._id,
      lectureTitle: lec.title,
      course: lec.course,
      link: lec.liveClass?.link,
      startTime: lec.liveClass?.startTime,
      endTime: lec.liveClass?.endTime,
      batch: lec.liveClass?.batch,
    }));

    res.json({ success: true, classes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteLiveClass = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id);
    if (!lecture) return res.status(404).json({ message: "Lecture not found" });

    // Delete from Zoom if meeting was auto-created
    if (lecture.liveClass?.zoomMeetingId) {
      await deleteZoomMeeting(lecture.liveClass.zoomMeetingId);
    }

    lecture.liveClass = undefined;
    await lecture.save();

    res.json({ success: true, message: "Live class removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── USERS ────────────────────────────────────────────────

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    await user.deleteOne();
    res.json({ success: true, message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── STATS ────────────────────────────────────────────────

export const getAllStats = async (req, res) => {
  try {
    const [totalCourses, totalLectures, totalUsers, totalEnrollments] = await Promise.all([
      Course.countDocuments(),
      Lecture.countDocuments(),
      User.countDocuments(),
      Enrollment.countDocuments(),
    ]);

    res.json({ success: true, stats: { totalCourses, totalLectures, totalUsers, totalEnrollments } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
