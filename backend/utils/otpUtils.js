import crypto from "crypto";

/** Generates a cryptographically secure 6-digit OTP string */
export const generateOtp = () =>
  String(crypto.randomInt(100000, 999999));

/** Returns a Date object N minutes from now */
export const otpExpiryTime = (minutes = 10) =>
  new Date(Date.now() + minutes * 60 * 1000);
