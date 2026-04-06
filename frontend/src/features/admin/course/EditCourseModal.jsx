import { useState } from "react";
import { updateCourse } from "../../../api/courseApi";
import toast from "react-hot-toast";
import { FaTimes, FaUpload } from "react-icons/fa";

const CATEGORIES = ["Quran", "Arabic", "Islamic Studies", "Programming", "Business", "Design", "Other"];

const EditCourseModal = ({ course, onClose, onSuccess }) => {
  const [form, setForm] = useState({
    title:       course.title       || "",
    description: course.description || "",
    price:       course.price       || "",
    duration:    course.duration    || "",
    category:    course.category    || "",
    createdBy:   course.createdBy   || "",
    image:       null,
  });
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      const file = e.target.files[0];
      if (!file) return;
      setForm((p) => ({ ...p, image: file }));
      setPreview(URL.createObjectURL(file));
    } else {
      setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title",       form.title);
    fd.append("description", form.description);
    fd.append("price",       Number(form.price));
    fd.append("duration",    Number(form.duration));
    fd.append("category",    form.category);
    fd.append("createdBy",   form.createdBy);
    if (form.image) fd.append("image", form.image);

    setLoading(true);
    try {
      await updateCourse(course._id, fd);
      toast.success("Course updated ✅");
      onSuccess?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 space-y-4 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>

        <div className="flex justify-between items-center border-b pb-3">
          <h2 className="text-xl font-semibold text-gray-800">Edit Course</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors"><FaTimes /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-sm text-gray-600 mb-1 block">Course Title *</label>
              <input name="title" value={form.title} onChange={handleChange} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>

            <div className="col-span-2">
              <label className="text-sm text-gray-600 mb-1 block">Description *</label>
              <textarea name="description" value={form.description} onChange={handleChange} required rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none resize-none" />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Price (₹) *</label>
              <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Duration (hours) *</label>
              <input name="duration" type="number" min="1" value={form.duration} onChange={handleChange} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Category *</label>
              <select name="category" value={form.category} onChange={handleChange} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none">
                <option value="">Select category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600 mb-1 block">Instructor *</label>
              <input name="createdBy" value={form.createdBy} onChange={handleChange} required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
          </div>

          {/* Image */}
          <div>
            <label className="text-sm text-gray-600 mb-1 block">Update Image (optional)</label>
            <label className="flex items-center gap-2 border-2 border-dashed border-gray-300 rounded-lg p-3 cursor-pointer hover:border-emerald-500 transition-colors">
              <FaUpload className="text-gray-400" />
              <span className="text-sm text-gray-500">{form.image ? form.image.name : "Click to change image"}</span>
              <input type="file" name="image" accept="image/*" onChange={handleChange} className="hidden" />
            </label>
            {(preview || course.image) && (
              <img src={preview || `http://localhost:5000/${course.image}`} alt="preview"
                className="mt-2 h-28 w-full object-cover rounded-lg" />
            )}
          </div>

          <div className="flex justify-end gap-3 pt-2 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100">Cancel</button>
            <button type="submit" disabled={loading}
              className="px-5 py-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors">
              {loading ? "Updating..." : "Update Course"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditCourseModal;
