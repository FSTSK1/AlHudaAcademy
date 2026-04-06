import { useEffect, useRef, useState } from "react";
import {
  getAdminLiveClasses, createLiveClass,
  updateLiveClass, deleteLiveClass,
} from "../../../api/liveClassApi";
import { getAdminCourses } from "../../../api/courseApi";
import toast from "react-hot-toast";
import {
  Video, Plus, Trash2, Pencil, X, Clock,
  BookOpen, Link2, Users, RefreshCw, Calendar,
} from "lucide-react";

// ── Helpers ───────────────────────────────────────────────
const STATUS_STYLE = {
  scheduled: "bg-blue-50 text-blue-700 border border-blue-200",
  live:      "bg-red-50 text-red-600 border border-red-200",
  completed: "bg-gray-100 text-gray-500 border border-gray-200",
};

const STATUS_DOT = {
  scheduled: "bg-blue-500",
  live:      "bg-red-500 animate-pulse",
  completed: "bg-gray-400",
};

const fmt = (d) =>
  new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

const toLocal = (d) => {
  if (!d) return "";
  const dt = new Date(d);
  dt.setMinutes(dt.getMinutes() - dt.getTimezoneOffset());
  return dt.toISOString().slice(0, 16);
};

// ── Skeleton ──────────────────────────────────────────────
const Skeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-5 space-y-3 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-3/4" />
    <div className="h-3 bg-gray-200 rounded w-1/2" />
    <div className="h-3 bg-gray-200 rounded w-2/3" />
    <div className="h-8 bg-gray-200 rounded-xl mt-4" />
  </div>
);

// ── Form Modal ────────────────────────────────────────────
const EMPTY = { title: "", description: "", course: "", zoomLink: "", batch: "", startTime: "", endTime: "" };

const ClassModal = ({ courses, initial, onClose, onSaved }) => {
  const [form, setForm]       = useState(initial ?? EMPTY);
  const [saving, setSaving]   = useState(false);
  const isEdit = !!initial?._id;

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.title.trim())    return toast.error("Title is required");
    if (!form.course)          return toast.error("Course is required");
    if (!form.startTime)       return toast.error("Start time is required");
    if (!form.endTime)         return toast.error("End time is required");
    if (new Date(form.endTime) <= new Date(form.startTime))
      return toast.error("End time must be after start time");

    setSaving(true);
    try {
      if (isEdit) {
        await updateLiveClass(initial._id, form);
        toast.success("Live class updated ✅");
      } else {
        await createLiveClass(form);
        toast.success("Live class scheduled 🚀");
      }
      onSaved();
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
              <Video className="w-4 h-4 text-emerald-600" />
            </div>
            <h2 className="font-semibold text-gray-800">
              {isEdit ? "Edit Live Class" : "Schedule Live Class"}
            </h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4 max-h-[70vh] overflow-y-auto">

          {/* Title */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
              Class Title *
            </label>
            <input value={form.title} onChange={(e) => set("title", e.target.value)}
              placeholder="e.g. Quran Tajweed — Session 3"
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
              Description
            </label>
            <textarea value={form.description} onChange={(e) => set("description", e.target.value)}
              placeholder="What will be covered in this class..."
              rows={2}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none" />
          </div>

          {/* Course */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
              Course *
            </label>
            <select value={form.course} onChange={(e) => set("course", e.target.value)}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all bg-white">
              <option value="">Select a course</option>
              {courses.map((c) => (
                <option key={c._id} value={c._id}>{c.title}</option>
              ))}
            </select>
          </div>

          {/* Zoom Link + Batch */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                Zoom Link
              </label>
              <input value={form.zoomLink} onChange={(e) => set("zoomLink", e.target.value)}
                placeholder="Auto-generated if empty"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                  focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                Batch
              </label>
              <input value={form.batch} onChange={(e) => set("batch", e.target.value)}
                placeholder="e.g. Batch A"
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                  focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
            </div>
          </div>

          {/* Start + End Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                Start Time *
              </label>
              <input type="datetime-local" value={form.startTime}
                onChange={(e) => set("startTime", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                  focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                End Time *
              </label>
              <input type="datetime-local" value={form.endTime}
                onChange={(e) => set("endTime", e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none
                  focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50">
          <button onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600
              hover:bg-gray-100 transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium
              hover:bg-emerald-700 disabled:opacity-50 transition-colors flex items-center gap-2">
            {saving && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
            {saving ? "Saving..." : isEdit ? "Update Class" : "Schedule Class"}
          </button>
        </div>
      </div>
    </div>
  );
};

// ── Class Card ────────────────────────────────────────────
const ClassCard = ({ cls, onEdit, onDelete }) => {
  const status = cls.status;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md
      transition-shadow overflow-hidden group">

      {/* Top color bar */}
      <div className={`h-1 w-full ${
        status === "live" ? "bg-red-500" :
        status === "scheduled" ? "bg-blue-500" : "bg-gray-300"
      }`} />

      <div className="p-5 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1
              rounded-full mb-2 ${STATUS_STYLE[status]}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[status]}`} />
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </span>
            <h3 className="font-semibold text-gray-800 truncate">{cls.title}</h3>
          </div>
          {/* Actions */}
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button onClick={() => onEdit(cls)}
              className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center
                hover:bg-blue-100 transition-colors">
              <Pencil className="w-3.5 h-3.5" />
            </button>
            <button onClick={() => onDelete(cls._id)}
              className="w-7 h-7 rounded-lg bg-red-50 text-red-500 flex items-center justify-center
                hover:bg-red-100 transition-colors">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Description */}
        {cls.description && (
          <p className="text-xs text-gray-500 line-clamp-2">{cls.description}</p>
        )}

        {/* Meta */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <BookOpen className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
            <span className="truncate">{cls.course?.title}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Calendar className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
            <span>{fmt(cls.startTime)}</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Clock className="w-3.5 h-3.5 text-purple-500 flex-shrink-0" />
            <span>Ends {fmt(cls.endTime)}</span>
          </div>
          {cls.batch && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Users className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
              <span>{cls.batch}</span>
            </div>
          )}
          {cls.instructor?.name && (
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-100 flex items-center justify-center
                text-emerald-700 font-bold text-[9px] flex-shrink-0">
                {cls.instructor.name[0]}
              </span>
              <span>{cls.instructor.name}</span>
            </div>
          )}
        </div>

        {/* Zoom link */}
        {cls.zoomLink ? (
          <a href={cls.zoomLink} target="_blank" rel="noreferrer"
            className={`flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm font-medium
              transition-colors mt-1
              ${status === "live"
                ? "bg-red-500 hover:bg-red-600 text-white"
                : status === "scheduled"
                ? "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200"
                : "bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none"
              }`}>
            <Link2 className="w-3.5 h-3.5" />
            {status === "live" ? "Join Live Class" : status === "scheduled" ? "Copy Link" : "Class Ended"}
          </a>
        ) : (
          <div className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-sm
            bg-amber-50 text-amber-600 border border-amber-200">
            <Link2 className="w-3.5 h-3.5" />
            No link yet
          </div>
        )}
      </div>
    </div>
  );
};

// ── Main Page ─────────────────────────────────────────────
const LiveClasses = () => {
  const [classes,  setClasses]  = useState([]);
  const [courses,  setCourses]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [modal,    setModal]    = useState(null); // null | "create" | classObj
  const [filter,   setFilter]   = useState("all");

  const load = async () => {
    setLoading(true);
    try {
      const [clsRes, crsRes] = await Promise.all([
        getAdminLiveClasses(),
        getAdminCourses(),
      ]);
      setClasses(clsRes.data.classes || []);
      setCourses(crsRes.data.courses || []);
    } catch {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  // Auto-refresh status every 30s
  useEffect(() => {
    const t = setInterval(load, 30_000);
    return () => clearInterval(t);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this live class?")) return;
    try {
      await deleteLiveClass(id);
      toast.success("Deleted");
      setClasses((p) => p.filter((c) => c._id !== id));
    } catch {
      toast.error("Delete failed");
    }
  };

  const filtered = filter === "all" ? classes : classes.filter((c) => c.status === filter);

  const counts = {
    all:       classes.length,
    scheduled: classes.filter((c) => c.status === "scheduled").length,
    live:      classes.filter((c) => c.status === "live").length,
    completed: classes.filter((c) => c.status === "completed").length,
  };

  const TABS = [
    { key: "all",       label: "All" },
    { key: "live",      label: "Live" },
    { key: "scheduled", label: "Scheduled" },
    { key: "completed", label: "Completed" },
  ];

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Live Classes</h1>
          <p className="text-gray-500 text-sm mt-0.5">{classes.length} total classes</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={load}
            className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex items-center justify-center
              text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <button onClick={() => setModal("create")}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm
              font-medium hover:bg-emerald-700 transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Schedule Class
          </button>
        </div>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Total",     value: counts.all,       color: "bg-gray-50 border-gray-200",    text: "text-gray-700" },
          { label: "Live Now",  value: counts.live,      color: "bg-red-50 border-red-200",      text: "text-red-600"  },
          { label: "Scheduled", value: counts.scheduled, color: "bg-blue-50 border-blue-200",    text: "text-blue-600" },
          { label: "Completed", value: counts.completed, color: "bg-gray-50 border-gray-200",    text: "text-gray-500" },
        ].map(({ label, value, color, text }) => (
          <div key={label} className={`rounded-2xl border p-4 ${color}`}>
            <p className={`text-2xl font-bold ${text}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {TABS.map(({ key, label }) => (
          <button key={key} onClick={() => setFilter(key)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all
              ${filter === key ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
            {label}
            <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full
              ${filter === key ? "bg-emerald-100 text-emerald-700" : "bg-gray-200 text-gray-500"}`}>
              {counts[key]}
            </span>
          </button>
        ))}
      </div>

      {/* ── Grid ── */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <Skeleton key={i} />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-gray-100">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
            <Video className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500 font-medium">No {filter !== "all" ? filter : ""} classes found</p>
          <button onClick={() => setModal("create")}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm
              hover:bg-emerald-700 transition-colors">
            <Plus className="w-4 h-4" /> Schedule First Class
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((cls) => (
            <ClassCard
              key={cls._id}
              cls={cls}
              onEdit={(c) => setModal({ ...c, startTime: toLocal(c.startTime), endTime: toLocal(c.endTime) })}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* ── Modal ── */}
      {modal && (
        <ClassModal
          courses={courses}
          initial={modal === "create" ? null : modal}
          onClose={() => setModal(null)}
          onSaved={load}
        />
      )}
    </div>
  );
};

export default LiveClasses;
