export const otpEmailTemplate = ({ userName, otp }) => `
  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; border-radius: 8px; overflow: hidden;">
    <div style="background: #10b981; padding: 24px; text-align: center;">
      <h1 style="color: white; margin: 0; font-size: 22px;">AlHuda Academy</h1>
      <p style="color: #d1fae5; margin: 4px 0 0;">Password Reset</p>
    </div>
    <div style="padding: 32px;">
      <p style="font-size: 16px; color: #374151;">Hi <strong>${userName}</strong>,</p>
      <p style="color: #6b7280;">Use the OTP below to reset your password. It expires in <strong>10 minutes</strong>.</p>
      <div style="text-align: center; margin: 32px 0;">
        <span style="font-size: 40px; font-weight: bold; letter-spacing: 12px; color: #10b981; background: #ecfdf5; padding: 16px 32px; border-radius: 12px; display: inline-block;">${otp}</span>
      </div>
      <p style="color: #9ca3af; font-size: 13px; text-align: center;">If you did not request this, please ignore this email.</p>
    </div>
    <div style="background: #f3f4f6; padding: 16px; text-align: center;">
      <p style="color: #9ca3af; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} AlHuda Academy. All rights reserved.</p>
    </div>
  </div>
`;

export const liveClassReminderTemplate = ({ userName, courseTitle, lectureTitle, startTime, link }) => {
  const formattedTime = new Date(startTime).toLocaleString("en-IN", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  });

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; border-radius: 8px; overflow: hidden;">
      <div style="background: #10b981; padding: 24px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 22px;">AlHuda Academy</h1>
        <p style="color: #d1fae5; margin: 4px 0 0;">Live Class Reminder</p>
      </div>

      <div style="padding: 32px;">
        <p style="font-size: 16px; color: #374151;">Hi <strong>${userName}</strong>,</p>
        <p style="color: #6b7280;">Your live class is starting in <strong>30 minutes</strong>. Don't miss it!</p>

        <div style="background: white; border: 1px solid #e5e7eb; border-radius: 8px; padding: 20px; margin: 24px 0;">
          <p style="margin: 0 0 8px;"><strong>📚 Course:</strong> ${courseTitle}</p>
          <p style="margin: 0 0 8px;"><strong>🎓 Lecture:</strong> ${lectureTitle}</p>
          <p style="margin: 0 0 8px;"><strong>🕐 Time:</strong> ${formattedTime}</p>
        </div>

        <div style="text-align: center; margin: 32px 0;">
          <a href="${link}"
            style="background: #10b981; color: white; padding: 14px 32px; border-radius: 6px; text-decoration: none; font-weight: bold; font-size: 16px;">
            Join Live Class
          </a>
        </div>

        <p style="color: #9ca3af; font-size: 13px; text-align: center;">
          If the button doesn't work, copy this link: <br/>
          <a href="${link}" style="color: #10b981;">${link}</a>
        </p>
      </div>

      <div style="background: #f3f4f6; padding: 16px; text-align: center;">
        <p style="color: #9ca3af; font-size: 12px; margin: 0;">© ${new Date().getFullYear()} AlHuda Academy. All rights reserved.</p>
      </div>
    </div>
  `;
};
