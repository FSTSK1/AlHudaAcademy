import Razorpay from "razorpay";

// ── WHY LAZY INIT ─────────────────────────────────────────
// In ES modules, all imports are hoisted and executed before any code in the
// importing file runs. This means razorpay.js executes BEFORE dotenv/config
// in server.js has a chance to populate process.env — causing:
//   Error: `key_id` or `oauthToken` is mandatory
//
// Fix: create the Razorpay instance lazily (on first use) so env vars are
// guaranteed to be loaded by the time it's called.

let _razorpay = null;

export const getRazorpay = () => {
  if (!_razorpay) {
    if (!process.env.RAZORPAY_KEY || !process.env.RAZORPAY_KEY_SECRET) {
      throw new Error("RAZORPAY_KEY and RAZORPAY_KEY_SECRET must be set in .env");
    }
    _razorpay = new Razorpay({
      key_id:     process.env.RAZORPAY_KEY,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
  return _razorpay;
};
