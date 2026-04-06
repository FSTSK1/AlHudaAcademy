import crypto from "crypto";
import mongoose from "mongoose";
import { getRazorpay } from "../config/razorpay.js";
import { Course } from "../models/course.model.js";
import { Payment } from "../models/payment.model.js";
import { Enrollment } from "../models/enrollment.model.js";

// ── CHECKOUT ──────────────────────────────────────────────
// Flow: validate → check enrollment → create Razorpay order → save pending payment
export const checkout = async (req, res) => {
  try {
    const { id: courseId } = req.params;

    // 1. Validate MongoDB ObjectId format
    if (!mongoose.Types.ObjectId.isValid(courseId))
      return res.status(400).json({ message: "Invalid course ID" });

    // 2. Check course exists
    const course = await Course.findById(courseId);
    if (!course)
      return res.status(404).json({ message: "Course not found" });

    // 3. Check user is not already enrolled
    const alreadyEnrolled = await Enrollment.findOne({
      user:   req.user._id,
      course: course._id,
    });
    if (alreadyEnrolled)
      return res.status(400).json({ message: "You are already enrolled in this course" });

    // 4. Create Razorpay order FIRST (before touching the database)
    //    This ensures we only save a payment record when Razorpay confirms the order.
    //    Previously: deleteMany ran before order creation — race condition possible.
    const amount = Number(course.price) * 100; // Razorpay expects paise (₹1 = 100 paise)

    const order = await getRazorpay().orders.create({
      amount,
      currency: "INR",
      receipt:  `rcpt_${Date.now()}`,
    });

    // 5. Now that we have a valid Razorpay order, clean up any stale pending
    //    payments for this user+course (e.g. from abandoned checkout sessions).
    //    We do this AFTER order creation to avoid the race condition where two
    //    simultaneous requests both delete each other's records.
    await Payment.deleteMany({
      user:   req.user._id,
      course: course._id,
      status: "pending",
    });

    // 6. Save a pending payment record linked to this Razorpay order.
    //    razorpay_payment_id is intentionally NOT set here (stays undefined)
    //    so the sparse unique index does not conflict with other pending payments.
    await Payment.create({
      user:              req.user._id,
      course:            course._id,
      amount:            course.price,
      razorpay_order_id: order.id,
      status:            "pending",
      // razorpay_payment_id: NOT set — will be set in verifyPayment after success
    });

    res.status(200).json({ success: true, order, course });
  } catch (error) {
    console.error("[CHECKOUT ERROR]", error.message);
    res.status(500).json({ message: "Failed to create order. Please try again." });
  }
};

// ── VERIFY PAYMENT ────────────────────────────────────────
// Flow: validate → verify HMAC signature → update payment → create enrollment
export const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // 1. All three fields are required for verification
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature)
      return res.status(400).json({ message: "Missing payment verification fields" });

    // 2. Verify Razorpay HMAC signature
    //    Razorpay signs: order_id + "|" + payment_id with your key_secret
    const expected = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expected !== razorpay_signature) {
      // Mark the payment as failed so admin can see it
      await Payment.findOneAndUpdate(
        { razorpay_order_id },
        { status: "failed" }
      );
      return res.status(400).json({
        success: false,
        message: "Payment signature mismatch. Verification failed.",
      });
    }

    // 3. Idempotency check — prevent processing the same payment twice
    //    (e.g. user refreshes the success page)
    const existing = await Payment.findOne({ razorpay_payment_id });
    if (existing)
      return res.json({ success: true, message: "Payment already verified" });

    // 4. Update the pending payment record → success
    //    Now we set razorpay_payment_id (previously undefined) — the sparse
    //    unique index will enforce no duplicates from this point forward.
    const payment = await Payment.findOneAndUpdate(
      { razorpay_order_id, user: req.user._id },
      {
        razorpay_payment_id,
        razorpay_signature,
        status: "success",
      },
      { new: true }
    );

    if (!payment)
      return res.status(404).json({
        message: "Payment record not found. Please contact support.",
      });

    // 5. Create or update enrollment (upsert is safe against duplicates)
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 1); // 1 year access

    await Enrollment.findOneAndUpdate(
      { user: req.user._id, course: payment.course },
      {
        user:       req.user._id,
        course:     payment.course,
        payment:    payment._id,
        expiryDate: expiry,
        status:     "active",
      },
      { upsert: true, new: true }
    );

    res.status(200).json({ success: true, message: "Enrollment successful 🎉" });
  } catch (error) {
    console.error("[VERIFY ERROR]", error.message);
    res.status(500).json({
      success: false,
      message: "Payment verification failed. Please contact support.",
    });
  }
};

// ── USER: My payment history ──────────────────────────────
export const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .populate("course", "title price image category")
      .sort({ createdAt: -1 });

    res.json({ success: true, payments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ── ADMIN: All payments with filters ─────────────────────
export const getAllPayments = async (req, res) => {
  try {
    const { status, from, to, search } = req.query;

    const filter = {};
    if (status && status !== "all") filter.status = status;
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = toDate;
      }
    }

    let payments = await Payment.find(filter)
      .populate("user",   "name email")
      .populate("course", "title price image category")
      .sort({ createdAt: -1 });

    // Post-query search on populated fields (name, email, title, IDs)
    if (search) {
      const q = search.toLowerCase();
      payments = payments.filter(
        (p) =>
          p.user?.name?.toLowerCase().includes(q)              ||
          p.user?.email?.toLowerCase().includes(q)             ||
          p.course?.title?.toLowerCase().includes(q)           ||
          p.razorpay_payment_id?.toLowerCase().includes(q)     ||
          p.razorpay_order_id?.toLowerCase().includes(q)
      );
    }

    const successPayments = payments.filter((p) => p.status === "success");
    const totalRevenue    = successPayments.reduce((s, p) => s + (p.amount || 0), 0);
    const uniqueStudents  = new Set(successPayments.map((p) => String(p.user?._id))).size;

    res.json({
      success: true,
      payments,
      stats: {
        total:        payments.length,
        totalRevenue,
        uniqueStudents,
        successCount: successPayments.length,
        pendingCount: payments.filter((p) => p.status === "pending").length,
        failedCount:  payments.filter((p) => p.status === "failed").length,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
