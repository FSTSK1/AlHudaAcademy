import LiveClass from "../models/liveClass.model.js";
import { Enrollment } from "../models/enrollment.model.js";
import { createZoomMeeting, deleteZoomMeeting } from "../utils/zoom.js";

// ── Helper: attach computed status to each class ─────────
const withStatus = (cls) => {
  const obj = cls.toObject();
  const now = new Date();
  if (now < new Date(obj.startTime)) obj.status = "scheduled";
  else if (now > new Date(obj.endTime)) obj.status = "completed";
  else obj.status = "live";
  return obj;
};

// ── ADMIN: Create ─────────────────────────────────────────
export const createLiveClass = async (req, res) => {
  try {
    const { title, description, course, zoomLink, batch, startTime, endTime } = req.body;

    if (!title || !course || !startTime || !endTime)
      return res.status(400).json({ message: "title, course, startTime and endTime are required" });

    if (new Date(endTime) <= new Date(startTime))
      return res.status(400).json({ message: "End time must be after start time" });

    let finalLink = zoomLink?.trim() || "";
    let zoomMeetingId = "";

    // Auto-generate Zoom link if not provided and Zoom is configured
    if (!finalLink && process.env.ZOOM_ACCOUNT_ID) {
      const zoom = await createZoomMeeting(startTime, title);
      finalLink = zoom?.join_url || "";
      zoomMeetingId = zoom?.id || "";
    }

    const liveClass = await LiveClass.create({
      title,
      description: description || "",
      course,
      instructor: req.user._id,
      zoomLink: finalLink,
      zoomMeetingId,
      batch: batch || "",
      startTime,
      endTime,
    });

    const populated = await liveClass.populate("course", "title image");
    res.status(201).json({ success: true, message: "Live class created", liveClass: withStatus(populated) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── ADMIN: Update ─────────────────────────────────────────
export const updateLiveClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) return res.status(404).json({ message: "Live class not found" });

    const fields = ["title", "description", "zoomLink", "batch", "startTime", "endTime"];
    fields.forEach((f) => { if (req.body[f] !== undefined) liveClass[f] = req.body[f]; });

    if (req.body.startTime && req.body.endTime &&
        new Date(req.body.endTime) <= new Date(req.body.startTime))
      return res.status(400).json({ message: "End time must be after start time" });

    await liveClass.save();
    const populated = await liveClass.populate("course", "title image");
    res.json({ success: true, message: "Live class updated", liveClass: withStatus(populated) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── ADMIN: Delete ─────────────────────────────────────────
export const deleteLiveClass = async (req, res) => {
  try {
    const liveClass = await LiveClass.findById(req.params.id);
    if (!liveClass) return res.status(404).json({ message: "Live class not found" });

    if (liveClass.zoomMeetingId) {
      await deleteZoomMeeting(liveClass.zoomMeetingId).catch(() => {});
    }

    await liveClass.deleteOne();
    res.json({ success: true, message: "Live class deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── ADMIN: Get all ────────────────────────────────────────
export const getAllLiveClasses = async (req, res) => {
  try {
    const classes = await LiveClass.find()
      .populate("course", "title image")
      .populate("instructor", "name email")
      .sort({ startTime: 1 });

    res.json({ success: true, classes: classes.map(withStatus) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── USER: Get classes for enrolled courses ────────────────
export const getUserLiveClasses = async (req, res) => {
  try {
    const now = new Date();

    // Get courses the user is enrolled in (not expired)
    const enrollments = await Enrollment.find({
      user: req.user._id,
      expiryDate: { $gt: now },
    }).select("course");

    const enrolledCourseIds = enrollments.map((e) => e.course);

    // Only show scheduled + live classes (not completed)
    const classes = await LiveClass.find({
      course: { $in: enrolledCourseIds },
      endTime: { $gt: now }, // hide completed
    })
      .populate("course", "title image")
      .populate("instructor", "name")
      .sort({ startTime: 1 });

    res.json({ success: true, classes: classes.map(withStatus) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
