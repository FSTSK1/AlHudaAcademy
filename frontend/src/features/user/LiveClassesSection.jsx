import { useEffect, useRef, useState } from "react";
import { getUserLiveClasses } from "../../api/liveClassApi";
import toast from "react-hot-toast";
import { Video, Clock, BookOpen, Users, ExternalLink, RefreshCw } from "lucide-react";

// ── Helpers ───────────────────────────────────────────────
const pad = (n) => String(n).padStart(2, "0");

const getCountdown = (startTime, now) => {
  const diff = new Date(startTime) - now;
  if (diff <= 0) return null;
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return { h, m, s, total: diff };
};

const fmt = (d) =>
  new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

// ── Countdown display ─────────────────────────────────────
const CountdownBadge = ({ startTime, now }) => {
  const cd = getCountdown(startTime, now);
  if (!cd) return null;

  const isClose = cd.total < 10 * 60 * 1000; // < 10 min

  return (
    <div className={`flex items-center gap-1.5 text-xs font-mono font-semibold px-3 py-1.5 rounded-xl
      ${isClose ? "bg-amber-50 text-amber-600 border border-amber-200" : "bg-blue-50 text-blue-600 border border-blue-200"}`}>
      <Clock className="w-3 h-3" />
      {cd.h > 0 && <span>{pad(cd.h)}h </span>}
      <span>{pad(cd.m)}m </span>
      <span>{pad(cd.s)}s</span>
    </div>
  );
};

// ── Single Class Card ─────────────────────────────────────
const ClassCard = ({ cls, now }) => {
  const status = cls.status;
  const isLive = status === "live";
  const isUpcoming = status === "scheduled";

  return (
    <div className={`bg-white rounded-2xl border overflow-hidden transition-shadow hover:shadow-md
      ${isLive ? "border-red-200 shadow-red-50 shadow-sm" : "border-gray-100"}`}>

      {/* Status bar */}
      <div className={`h-1 w-full ${isLive ? "bg-red-500" : isUpcoming ? "bg-blue-400" : "bg-gray-200"}`} />

      <div className="p-5 space-y-3">
        {/* Title + status */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            {isLive && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-600
                bg-red-50 border border-red-200 px-2.5 py-1 rounded-full mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                LIVE NOW
              </span>
            )}
            <h3 className="font-semibold text-gray-800 leading-snug">{cls.title}</h3>
          </div>
          {isUpcoming && <CountdownBadge startTime={cls.startTime} now={now} />}
        </div>

        {/* Description */}
        {cls.description && (
          <p className="text-xs text-gray-500 line-clamp-2">{cls.description}</p>
        )}

        {/* Meta */}
        <div className="space-y-1.5">
          {cls.course?.title && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <BookOpen className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
              <span className="truncate">{cls.course.title}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
            <span>{fmt(cls.startTime)} → {new Date(cls.endTime).toLocaleTimeString("en-IN", { timeStyle: "short" })}</span>
          </div>
          {cls.batch && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Users className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              <span>{cls.batch}</span>
            </div>
          )}
          {cls.instructor?.name && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-3.5 h-3.5 rounded-full bg-emerald-100 flex items-center justify-center
                text-emerald-700 font-bold text-[9px] flex-shrink-0">
                {cls.instructor.name[0]}
              </div>
              <span>{cls.instructor.name}</span>
            </div>
          )}
        </div>

        {/* Join button */}
        <button
          disabled={!isLive}
          onClick={() => isLive && window.open(cls.zoomLink, "_blank")}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium
            transition-all mt-1
            ${isLive
              ? "bg-red-500 hover:bg-red-600 text-white shadow-sm hover:shadow-md"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
        >
          {isLive ? (
            <><ExternalLink className="w-4 h-4" /> Join Now</>
          ) : (
            <><Clock className="w-4 h-4" /> Not Started Yet</>
          )}
        </button>
      </div>
    </div>
  );
};

// ── Main Component ────────────────────────────────────────
const LiveClassesSection = () => {
  const [classes,  setClasses]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [now,      setNow]      = useState(Date.now());
  const notifiedRef = useRef(new Set());

  useEffect(() => {
    getUserLiveClasses()
      .then(({ data }) => setClasses(data.classes || []))
      .catch(() => toast.error("Failed to load live classes"))
      .finally(() => setLoading(false));
  }, []);

  // Real-time clock — tick every second
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  // 10-min browser reminder toast
  useEffect(() => {
    classes.forEach((cls) => {
      const cd = getCountdown(cls.startTime, now);
      if (cd && cd.total < 10 * 60 * 1000 && !notifiedRef.current.has(cls._id)) {
        toast(`⏰ "${cls.title}" starts in less than 10 minutes!`, { icon: "📡" });
        notifiedRef.current.add(cls._id);
      }
    });
  }, [now, classes]);

  if (loading)
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
        ))}
      </div>
    );

  if (classes.length === 0)
    return (
      <div className="flex flex-col items-center justify-center py-12 bg-white rounded-2xl border border-gray-100">
        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
          <Video className="w-7 h-7 text-gray-400" />
        </div>
        <p className="text-gray-500 font-medium text-sm">No upcoming live classes</p>
        <p className="text-gray-400 text-xs mt-1">Check back later for scheduled sessions</p>
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {classes.map((cls) => (
        <ClassCard key={cls._id} cls={cls} now={now} />
      ))}
    </div>
  );
};

export default LiveClassesSection;
