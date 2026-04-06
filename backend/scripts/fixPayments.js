/**
 * Run once to backfill amount + status on existing payments:
 *   node scripts/fixPayments.js
 */
import "dotenv/config";
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGO_URI);
const db = mongoose.connection.db;
const col = db.collection("payments");

// 1. Backfill status on all payments that have razorpay_payment_id (they were verified)
const r1 = await col.updateMany(
  { razorpay_payment_id: { $exists: true, $ne: "" }, status: { $exists: false } },
  { $set: { status: "success", paymentMethod: "razorpay", currency: "INR" } }
);
console.log(`Set status=success on ${r1.modifiedCount} payments`);

// 2. Set pending on any remaining without status
const r2 = await col.updateMany(
  { status: { $exists: false } },
  { $set: { status: "pending", paymentMethod: "razorpay", currency: "INR" } }
);
console.log(`Set status=pending on ${r2.modifiedCount} payments`);

// 3. Backfill amount from course price using aggregation
const payments = await col.find({ amount: { $exists: false } }).toArray();
console.log(`Found ${payments.length} payments without amount`);

for (const p of payments) {
  if (!p.course) continue;
  const course = await db.collection("courses").findOne({ _id: p.course });
  if (course?.price) {
    await col.updateOne({ _id: p._id }, { $set: { amount: course.price } });
    console.log(`  Fixed amount for payment ${p._id} → ₹${course.price}`);
  }
}

console.log("Done ✅");
await mongoose.disconnect();
