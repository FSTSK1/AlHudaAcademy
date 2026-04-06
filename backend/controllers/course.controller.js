import { Course } from "../models/course.model.js";
import Lecture from "../models/lecture.model.js";
import { Enrollment } from "../models/enrollment.model.js";

export const getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getSingleCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json({ success: true, course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const fetchLectures = async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      user: req.user._id,
      course: req.params.id,
    });

    if (!enrollment)
      return res.status(403).json({ message: "Please enroll to access lectures" });

    if (new Date() > enrollment.expiryDate)
      return res.status(403).json({ message: "Your enrollment has expired" });

    const lectures = await Lecture.find({ course: req.params.id }).select("-video");
    res.json({ success: true, lectures });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyCourses = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user._id })
      .populate("course")
      .sort({ createdAt: -1 });

    const courses = enrollments.map((e) => ({
      ...e.course.toObject(),
      expiryDate: e.expiryDate,
    }));

    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLiveClasses = async (req, res) => {
  try {
    // Only show live classes for courses the user is enrolled in
    const enrollments = await Enrollment.find({ user: req.user._id }).select("course");
    const enrolledCourseIds = enrollments.map((e) => e.course);

    const lectures = await Lecture.find({
      course: { $in: enrolledCourseIds },
      "liveClass.link": { $exists: true, $ne: null },
    })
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
