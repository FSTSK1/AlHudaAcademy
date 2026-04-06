import { createContext, useContext, useEffect, useState } from "react";
import { getAllCourses } from "../api/courseApi";

const CourseContext = createContext();

// Provides course list to the whole app (public pages like Home, Courses)
export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  useEffect(() => {
    getAllCourses()
      .then(({ data }) => setCourses(data.courses || [])) // safe fallback
      .catch(() => setError("Failed to load courses"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <CourseContext.Provider value={{ courses, loading, error }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourse = () => useContext(CourseContext);
