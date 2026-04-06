import mongoose from "mongoose";

const liveClassSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    zoomLink: { type: String, default: "" },
    zoomMeetingId: { type: String, default: "" },
    batch: { type: String, default: "" },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: {
      type: String,
      enum: ["scheduled", "live", "completed"],
      default: "scheduled",
    },
  },
  { timestamps: true }
);

// Virtual: compute status from time without cron dependency
liveClassSchema.virtual("computedStatus").get(function () {
  const now = new Date();
  if (now < this.startTime) return "scheduled";
  if (now > this.endTime) return "completed";
  return "live";
});

liveClassSchema.set("toJSON", { virtuals: true });
liveClassSchema.set("toObject", { virtuals: true });

const LiveClass = mongoose.model("LiveClass", liveClassSchema);
export default LiveClass;
