/**
 * Run once to fix backslash image paths already stored in MongoDB:
 *   node scripts/fixImagePaths.js
 */
import "dotenv/config";
import mongoose from "mongoose";
import { Course } from "../models/course.model.js";

await mongoose.connect(process.env.MONGO_URI);

const courses = await Course.find({ image: /\\/ });
console.log(`Found ${courses.length} course(s) with backslash paths`);

for (const course of courses) {
  course.image = course.image.replace(/\\/g, "/");
  await course.save();
  console.log(`Fixed: ${course.title} -> ${course.image}`);
}

console.log("Done");
await mongoose.disconnect();
