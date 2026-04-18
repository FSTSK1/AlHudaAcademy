import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String,
          required: true,
          trim: true 
      },
    email: { type: String,
           required: true,
           unique: true,
           lowercase: true },
    password: { type: String,
               required: true 
              },
    role: { type: String,
           enum: ["admin", "user"],
            default: "user" },

    // ── Password Reset via OTP ────────────────────────────
    resetPasswordOtp: { type: String,   default: null },
    otpExpiry:        { type: Date,     default: null },
    otpAttempts:      { type: Number,   default: 0    },
  },
      { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
