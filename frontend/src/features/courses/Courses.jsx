import { useState, useMemo } from "react";
import { useCourse } from "../../context/CourseContext";
import CourseCard from "./CourseCard";
import { MagnifyingGlassIcon, Squares2X2Icon, Bars3Icon } from "@heroicons/react/24/outline";

const Courses = () => {
  const { courses, loading, error } = useCourse();
  const [search, setSearch]         = useState("");
  const [view, setView]             = useState("grid");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Derive categories dynamically from real data
  const categories = useMemo(() => {
    const cats = new Set(courses.map((c) => c.category?.toLowerCase()).filter(Boolean));
    return ["all", ...cats];
  }, [courses]);

  const filtered = courses.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = c.title?.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q);
    const matchCat = selectedCategory === "all" || c.category?.toLowerCase() === selectedCategory;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white py-16 text-center">
        <h1 className="text-4xl font-bold mb-3">AlHuda Academy 🎓</h1>
        <p className="text-emerald-100">Learn Deen & Skills with Excellence</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Search + Filter */}
        <div className="bg-white p-5 rounded-xl shadow mb-8 flex flex-col lg:flex-row gap-4 justify-between items-center">
          <div className="relative w-full lg:w-96">
            <MagnifyingGlassIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg text-sm capitalize transition-colors ${
                  selectedCategory === cat ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
            <button onClick={() => setView("grid")}
              className={`p-2 rounded-md transition-all ${view === "grid" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500"}`}>
              <Squares2X2Icon className="h-5 w-5" />
            </button>
            <button onClick={() => setView("list")}
              className={`p-2 rounded-md transition-all ${view === "list" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500"}`}>
              <Bars3Icon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className={`grid gap-6 ${view === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-72 bg-gray-200 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 text-red-500">{error}</div>
        ) : (
          <>
            <p className="mb-4 text-gray-600">
              Showing <b>{filtered.length}</b> of <b>{courses.length}</b> courses
            </p>

            {filtered.length > 0 ? (
              <div className={view === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"}>
                {filtered.map((c) => <CourseCard key={c._id} course={c} view={view} />)}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-xl">
                <p className="text-gray-500 text-lg">No courses found</p>
                <button onClick={() => { setSearch(""); setSelectedCategory("all"); }}
                  className="mt-3 text-emerald-600 hover:underline">
                  Clear filters
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Courses;
