import mongoose from "mongoose";

const lectureSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    video: { type: String },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    liveClass: {
      link: String,
      startTime: Date,
      endTime: Date,
      batch: String,
      zoomMeetingId: String,
    },
  },
  { timestamps: true }
);

const Lecture = mongoose.models.Lecture || mongoose.model("Lecture", lectureSchema);
export default Lecture;
