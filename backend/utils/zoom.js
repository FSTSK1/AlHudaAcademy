import axios from "axios";

const getZoomAccessToken = async () => {
  const { data } = await axios.post(
    `https://zoom.us/oauth/token?grant_type=account_credentials&account_id=${process.env.ZOOM_ACCOUNT_ID}`,
    {},
    {
      auth: {
        username: process.env.ZOOM_CLIENT_ID,
        password: process.env.ZOOM_CLIENT_SECRET,
      },
    }
  );
  return data.access_token;
};

export const createZoomMeeting = async (startTime, topic = "Live Class", duration = 60) => {
  try {
    const token = await getZoomAccessToken();
    const { data } = await axios.post(
      "https://api.zoom.us/v2/users/me/meetings",
      { topic, type: 2, start_time: startTime, duration, timezone: "Asia/Kolkata" },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return { join_url: data.join_url, id: data.id };
  } catch (error) {
    console.error("[ZOOM] Create meeting error:", error.response?.data || error.message);
    return null;
  }
};

export const deleteZoomMeeting = async (meetingId) => {
  try {
    const token = await getZoomAccessToken();
    await axios.delete(
      `https://api.zoom.us/v2/meetings/${meetingId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log(`[ZOOM] Meeting ${meetingId} deleted`);
    return true;
  } catch (error) {
    console.error("[ZOOM] Delete meeting error:", error.response?.data || error.message);
    return false;
  }
};
