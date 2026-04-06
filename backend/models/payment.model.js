import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    user: {
      type:     mongoose.Schema.Types.ObjectId,
      ref:      "User",
      required: true,
    },
    course: {
      type:     mongoose.Schema.Types.ObjectId,
      ref:      "Course",
      required: true,
    },
    amount: {
      type:     Number,
      required: true,
    },
    currency: {
      type:    String,
      default: "INR",
    },
    paymentMethod: {
      type:    String,
      default: "razorpay",
    },

    // Set by checkout — always present
    razorpay_order_id: {
      type:     String,
      required: true,
    },

    // ── BUG FIX ───────────────────────────────────────────
    // Previously: default: ""
    // Problem: MongoDB sparse index skips null/undefined but NOT empty string "".
    // When two pending payments both had razorpay_payment_id: "", the unique
    // sparse index threw E11000 duplicate key error on the second insert.
    // Fix: remove the default so the field is undefined (not "") on pending
    // payments — the sparse index then correctly skips them.
    razorpay_payment_id: {
      type: String,
      // No default — stays undefined until payment is verified
    },
    razorpay_signature: {
      type: String,
      // No default — stays undefined until payment is verified
    },

    status: {
      type:    String,
      enum:    ["pending", "success", "failed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

// Sparse unique index: allows multiple documents with no razorpay_payment_id
// (pending payments), but enforces uniqueness once a payment_id is set.
// Works correctly only when the field is undefined/null — NOT empty string "".
paymentSchema.index(
  { razorpay_payment_id: 1 },
  { unique: true, sparse: true }
);

export const Payment = mongoose.model("Payment", paymentSchema);
