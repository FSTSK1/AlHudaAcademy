import cron from "node-cron";
import LiveClass from "../models/liveClass.model.js";
import { Enrollment } from "../models/enrollment.model.js";
import { sendEmail } from "./email.js";
import { liveClassReminderTemplate } from "./emailTemplates.js";

// ── JOB 1: Reminder emails 30 min before class ───────────
// Runs every minute — 29–31 min window prevents double-send
const scheduleReminderEmails = () => {
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      const windowStart = new Date(now.getTime() + 29 * 60 * 1000);
      const windowEnd   = new Date(now.getTime() + 31 * 60 * 1000);

      const upcoming = await LiveClass.find({
        startTime: { $gte: windowStart, $lte: windowEnd },
        status: "scheduled",
      }).populate("course", "title").populate("instructor", "name");

      for (const cls of upcoming) {
        const enrollments = await Enrollment.find({
          course: cls.course._id,
          expiryDate: { $gt: now },
        }).populate("user", "name email");

        for (const { user } of enrollments) {
          if (!user?.email) continue;
          await sendEmail({
            to: user.email,
            subject: `⏰ Live Class in 30 min — ${cls.title}`,
            html: liveClassReminderTemplate({
              userName:     user.name,
              courseTitle:  cls.course.title,
              lectureTitle: cls.title,
              startTime:    cls.startTime,
              link:         cls.zoomLink,
            }),
          }).catch((e) => console.error(`[CRON] Email failed for ${user.email}:`, e.message));
        }
      }
    } catch (e) {
      console.error("[CRON] Reminder error:", e.message);
    }
  });
};

// ── JOB 2: Auto-update status every minute ───────────────
const scheduleStatusUpdates = () => {
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();

      await Promise.all([
        // scheduled → live
        LiveClass.updateMany(
          { startTime: { $lte: now }, endTime: { $gt: now }, status: "scheduled" },
          { $set: { status: "live" } }
        ),
        // live → completed
        LiveClass.updateMany(
          { endTime: { $lte: now }, status: { $ne: "completed" } },
          { $set: { status: "completed" } }
        ),
      ]);
    } catch (e) {
      console.error("[CRON] Status update error:", e.message);
    }
  });
};

const startCronJobs = () => {
  scheduleReminderEmails();
  scheduleStatusUpdates();
  console.log("[CRON] All jobs scheduled");
};

export default startCronJobs;
