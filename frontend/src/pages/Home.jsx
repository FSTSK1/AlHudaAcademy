import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllCourses } from "../api/courseApi";
import { imgUrl } from "../utils/imgUrl";
import {
  FaStar, FaStarHalfAlt, FaRegStar,
  FaArrowRight, FaPlayCircle, FaCheckCircle,
  FaUsers, FaBookOpen, FaGlobe,
  FaQuran, FaLanguage, FaLaptopCode, FaChartLine,
  FaCertificate, FaQuoteRight,
} from "react-icons/fa";
import { MdSchool, MdVerified, MdAccessTime } from "react-icons/md";

// ── Static content (marketing copy — intentionally not from backend) ──────────

const STATS = [
  { icon: FaUsers,    value: "50,000+", label: "Happy Students" },
  { icon: FaBookOpen, value: "200+",    label: "Online Courses" },
  { icon: MdSchool,   value: "100+",    label: "Expert Instructors" },
  { icon: FaGlobe,    value: "50+",     label: "Countries" },
];

const FEATURES = [
  { icon: FaQuran,       title: "Islamic Studies",  description: "Comprehensive Quran, Hadith, and Fiqh courses taught by qualified scholars.", color: "from-emerald-500 to-teal-600" },
  { icon: FaLanguage,    title: "Arabic Language",  description: "Learn classical and modern Arabic with interactive lessons and practice.", color: "from-blue-500 to-cyan-600" },
  { icon: FaLaptopCode,  title: "Modern Skills",    description: "Programming, business, and professional development courses.", color: "from-purple-500 to-pink-600" },
  { icon: FaChartLine,   title: "Career Growth",    description: "Practical skills and certifications to advance your career.", color: "from-orange-500 to-red-600" },
  { icon: FaCertificate, title: "Certification",    description: "Get verified certificates upon completion.", color: "from-green-500 to-emerald-600" },
  { icon: FaUsers,       title: "Community",        description: "Join a global community of learners and scholars.", color: "from-indigo-500 to-purple-600" },
];

const TESTIMONIALS = [
  { name: "Mohammed Abdullah", role: "Quran Course Student",    rating: 5,   image: "https://i.pravatar.cc/150?img=11", content: "AlHuda Academy transformed my understanding of the Quran. The tajweed course was exceptional." },
  { name: "Aisha Rahman",      role: "Arabic Language Learner", rating: 5,   image: "https://i.pravatar.cc/150?img=5",  content: "The structured curriculum and practice exercises helped me progress quickly in Arabic." },
  { name: "Omar Farooq",       role: "Web Development Student", rating: 4.5, image: "https://i.pravatar.cc/150?img=8",  content: "The web development bootcamp exceeded my expectations. Now I'm working as a junior developer." },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

const renderStars = (rating = 4.5) =>
  Array.from({ length: 5 }, (_, i) => {
    const full = Math.floor(rating);
    if (i < full) return <FaStar key={i} className="text-yellow-400 text-sm" />;
    if (i === full && rating % 1 !== 0) return <FaStarHalfAlt key={i} className="text-yellow-400 text-sm" />;
    return <FaRegStar key={i} className="text-yellow-400 text-sm" />;
  });

// ── Course card used only on the Home page ────────────────────────────────────
const HomeCourseCard = ({ course }) => (
  <Link
    to={`/course/${course._id}`}
    className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group block"
  >
    <div className="relative h-48 overflow-hidden">
      <img
        src={imgUrl(course.image)}
        alt={course.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        onError={(e) => { e.target.src = "https://placehold.co/400x200?text=Course"; }}
      />
      <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur text-gray-700 text-xs px-2 py-1 rounded">
        {course.category}
      </span>
    </div>
    <div className="p-4">
      <h3 className="font-bold text-gray-900 mb-1 line-clamp-2 group-hover:text-emerald-600 transition-colors">
        {course.title}
      </h3>
      <p className="text-sm text-gray-500 mb-2">{course.createdBy}</p>
      <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
        <span className="flex items-center gap-1">
          <MdAccessTime className="text-emerald-500" />{course.duration}h
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-emerald-600">₹{course.price}</span>
        <span className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          Enroll
        </span>
      </div>
    </div>
  </Link>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const Home = () => {
  const [courses,          setCourses]          = useState([]);
  const [coursesLoading,   setCoursesLoading]   = useState(true);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Fetch first 4 courses from backend for the "Popular Courses" section
  useEffect(() => {
    getAllCourses()
      .then(({ data }) => setCourses((data.courses || []).slice(0, 4)))
      .catch(() => {})
      .finally(() => setCoursesLoading(false));
  }, []);

  // Auto-rotate testimonials every 5 seconds
  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial((p) => (p + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?auto=format&fit=crop&w=1950&q=80"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/95 to-teal-900/95" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-32 text-center">
          <div className="inline-flex items-center bg-white/10 backdrop-blur px-4 py-2 rounded-full mb-8">
            <MdVerified className="text-emerald-400 mr-2" />
            <span className="text-white text-sm">Islamic Learning Excellence Since 2015</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Learn <span className="text-emerald-400">Deen & Skills</span>
            <br />for a Better Future
          </h1>

          <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-10">
            Join 50,000+ students worldwide in mastering Islamic sciences and modern skills.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/courses"
              className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition-colors text-lg flex items-center justify-center gap-2 group">
              Explore Courses <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/auth"
              className="bg-white/10 backdrop-blur text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors text-lg flex items-center justify-center gap-2">
              <FaPlayCircle /> Get Started
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {STATS.map(({ icon: Icon, value, label }, i) => (
              <div key={i} className="text-center">
                <Icon className="text-3xl text-emerald-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-sm text-gray-300">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-emerald-600">AlHuda Academy?</span>
            </h2>
            <p className="text-lg text-gray-600">
              We combine traditional Islamic knowledge with modern skills.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div key={i} className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 p-6 group">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${f.color} text-white text-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <f.icon />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 mb-4">{f.description}</p>
                <Link to="/courses" className="text-emerald-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <FaArrowRight className="text-sm" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Popular Courses — fetched from backend ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Popular <span className="text-emerald-600">Courses</span>
              </h2>
              <p className="text-lg text-gray-600">Start your learning journey with our most popular courses</p>
            </div>
            <Link to="/courses" className="text-emerald-600 font-semibold flex items-center gap-2 hover:gap-3 transition-all">
              View All Courses <FaArrowRight />
            </Link>
          </div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-72 bg-gray-200 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <MdSchool className="text-5xl mx-auto mb-2" />
              <p>No courses available yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courses.map((c) => <HomeCourseCard key={c._id} course={c} />)}
            </div>
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our <span className="text-emerald-600">Students Say</span>
            </h2>
          </div>
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute -top-6 left-0 text-6xl text-emerald-200 opacity-50">
              <FaQuoteRight />
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img
                  src={TESTIMONIALS[activeTestimonial].image}
                  alt={TESTIMONIALS[activeTestimonial].name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-emerald-100 object-cover"
                />
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
                    {renderStars(TESTIMONIALS[activeTestimonial].rating)}
                  </div>
                  <p className="text-gray-600 text-lg mb-4 italic">
                    "{TESTIMONIALS[activeTestimonial].content}"
                  </p>
                  <h4 className="font-bold text-gray-900">{TESTIMONIALS[activeTestimonial].name}</h4>
                  <p className="text-sm text-gray-500">{TESTIMONIALS[activeTestimonial].role}</p>
                </div>
              </div>
            </div>
            {/* Dot navigation */}
            <div className="flex justify-center gap-2 mt-6">
              {TESTIMONIALS.map((_, i) => (
                <button key={i} onClick={() => setActiveTestimonial(i)}
                  className={`h-2 rounded-full transition-all ${i === activeTestimonial ? "w-8 bg-emerald-600" : "w-2 bg-gray-300 hover:bg-emerald-400"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-emerald-100 mb-8">Join thousands of students and start learning today</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/auth" className="bg-white text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition-colors text-lg">
              Get Started Now
            </Link>
            <Link to="/courses" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors text-lg">
              Browse Courses
            </Link>
          </div>
          <p className="text-emerald-200 text-sm mt-6 flex items-center justify-center gap-2">
            <FaCheckCircle /> 30-day money-back guarantee • Lifetime access • Certificate included
          </p>
        </div>
      </section>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-emerald-600 text-white w-12 h-12 rounded-full shadow-lg hover:bg-emerald-700 transition-colors flex items-center justify-center z-50"
      >
        ↑
      </button>
    </div>
  );
};

export default Home;
