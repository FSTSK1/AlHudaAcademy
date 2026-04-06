import { useState, useEffect } from "react";
import { getAdminCourses, deleteCourse } from "../../../api/courseApi";
import AddCourseModal from "./AddCourseModal";
import EditCourseModal from "./EditCourseModal";
import toast from "react-hot-toast";
import { FaSearch, FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import { MdSchool } from "react-icons/md";

const CATEGORIES = ["All", "Quran", "Arabic", "Islamic Studies", "Programming", "Business", "Design", "Other"];

const ManageCourses = () => {
  const [courses, setCourses]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState("");
  const [category, setCategory]     = useState("All");
  const [showAdd, setShowAdd]       = useState(false);
  const [editCourse, setEditCourse] = useState(null);

  const fetchCourses = () => {
    setLoading(true);
    getAdminCourses()
      .then(({ data }) => setCourses(data.courses || []))
      .catch(() => toast.error("Failed to load courses"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course and all its lectures?")) return;
    try {
      await deleteCourse(id);
      toast.success("Course deleted");
      setCourses((prev) => prev.filter((c) => c._id !== id));
    } catch {
      toast.error("Delete failed");
    }
  };

  const filtered = courses.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = c.title?.toLowerCase().includes(q) || c.createdBy?.toLowerCase().includes(q);
    const matchCat = category === "All" || c.category === category;
    return matchSearch && matchCat;
  });

  if (loading)
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="h-64 bg-gray-200 rounded-xl animate-pulse" />
        ))}
      </div>
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Manage Courses</h1>
          <p className="text-gray-500 mt-1">{courses.length} total courses</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2 shadow-sm"
        >
          <FaPlus /> Create Course
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by title or instructor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none"
          />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
        >
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl text-gray-400">
          <MdSchool className="text-5xl mx-auto mb-2" />
          <p>No courses found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <div key={course._id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <img
                src={`http://localhost:5000/${course.image}`}
                alt={course.title}
                className="h-44 w-full object-cover"
                onError={(e) => { e.target.src = "https://placehold.co/400x200?text=Course"; }}
              />
              <div className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-gray-800 line-clamp-2">{course.title}</h3>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full whitespace-nowrap">
                    {course.category}
                  </span>
                </div>
                <p className="text-sm text-gray-500">By {course.createdBy}</p>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>₹{course.price}</span>
                  <span>{course.duration}h</span>
                </div>
                <div className="flex gap-2 pt-2 border-t">
                  <button
                    onClick={() => setEditCourse(course)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 text-sm text-indigo-600 border border-indigo-200 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    <FaEdit /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="flex-1 flex items-center justify-center gap-1 py-1.5 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <FaTrash /> Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showAdd && <AddCourseModal onClose={() => setShowAdd(false)} onSuccess={fetchCourses} />}
      {editCourse && <EditCourseModal course={editCourse} onClose={() => setEditCourse(null)} onSuccess={fetchCourses} />}
    </div>
  );
};

export default ManageCourses;
