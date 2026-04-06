import { useEffect, useState } from "react";

const LectureCard = ({ lecture }) => {
  const [timeLeft, setTimeLeft] = useState("");

  const now = new Date();
  const start = new Date(lecture?.liveClass?.startTime);
  const end = new Date(lecture?.liveClass?.endTime);

  const isLive = lecture.liveClass && now >= start && now <= end;
  const isUpcoming = lecture.liveClass && now < start;

  // ⏳ Countdown
  useEffect(() => {
    if (!isUpcoming) return;

    const interval = setInterval(() => {
      const diff = new Date(start) - new Date();

      if (diff <= 0) {
        setTimeLeft("Live Now 🔴");
        return;
      }

      const mins = Math.floor(diff / 60000);
      const hrs = Math.floor(mins / 60);

      setTimeLeft(`${hrs}h ${mins % 60}m left`);
    }, 1000);

    return () => clearInterval(interval);
  }, [lecture]);

  return (
    <div className="border p-4 rounded-xl shadow-sm space-y-3 bg-white">

      <h3 className="font-semibold text-lg">{lecture.title}</h3>

      {/* 🔴 LIVE */}
      {isLive && (
        <div className="flex items-center justify-between">
          <span className="text-red-600 font-semibold">🔴 Live Now</span>

          <a
            href={lecture.liveClass.link}
            target="_blank"
            className="bg-red-600 text-white px-3 py-1 rounded"
          >
            Join Now
          </a>
        </div>
      )}

      {/* ⏳ UPCOMING */}
      {isUpcoming && (
        <p className="text-blue-600 font-medium">
          ⏳ {timeLeft}
        </p>
      )}

      {/* ❌ NOT LIVE */}
      {!isLive && !isUpcoming && (
        <p className="text-gray-500 text-sm">
          Class ended / not scheduled
        </p>
      )}
    </div>
  );
};

export default LectureCard;