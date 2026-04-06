// Builds the full URL for a backend-served image.
// Reads VITE_API_URL so it works in dev and production without code changes.
const BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000/api")
  .replace("/api", ""); // images are served at /uploads/, not /api/uploads/

export const imgUrl = (path) => {
  if (!path) return "https://placehold.co/400x200?text=Course";
  if (path.startsWith("http")) return path; // already absolute
  return `${BASE}/${path}`;
};
