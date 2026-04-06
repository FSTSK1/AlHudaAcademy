import { useContext, useState, useEffect } from "react";
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router-dom";
import { getMyCourses } from "../../api/courseApi";
import { getMyPayments } from "../../api/paymentApi";
import { MdSchool, MdPayment } from "react-icons/md";
import { imgUrl } from "../../utils/imgUrl";
import UserSidebar from "./Sidebar";
import LiveClassesSection from "./LiveClassesSection";
import Profile from "./Profile";

// ── Tab: Overview ─────────────────────────────────────────
const OverviewTab = ({ user, courses, payments }) => (
  <div className="space-y-6">
    <h2 className="text-xl font-bold text-gray-800">Welcome, {user?.name || "User"} 👋</h2>

    {/* Quick stats */}
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
        <p className="text-sm text-gray-500">Enrolled Courses</p>
        <p className="text-3xl font-bold text-emerald-700">{courses.length}</p>
      </div>
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-gray-500">Payments</p>
        <p className="text-3xl font-bold text-blue-700">{payments.length}</p>
      </div>
    </div>

    {/* Upcoming live classes */}
    <div>
      <h3 className="font-semibold text-gray-700 mb-3">Upcoming Live Classes</h3>
      <LiveClassesSection />
    </div>
  </div>
);

// ── Tab: My Courses ───────────────────────────────────────
const CoursesTab = ({ courses, loading }) => {
  if (loading) return <p className="text-gray-400 text-sm">Loading courses...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">My Courses</h2>
      {courses.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <MdSchool className="text-5xl mx-auto mb-2" />
          <p>No enrolled courses yet</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c) => (
            <div key={c._id} className="border rounded-xl overflow-hidden hover:shadow-md transition-shadow bg-white">
              <img
                src={imgUrl(c.image)}
                alt={c.title}
                className="h-36 w-full object-cover"
                onError={(e) => { e.target.src = "https://placehold.co/400x200?text=Course"; }}
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{c.title}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{c.description}</p>
                {c.expiryDate && (
                  <p className="text-xs text-gray-400 mt-2">
                    Expires: {new Date(c.expiryDate).toLocaleDateString()}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Tab: Payments ─────────────────────────────────────────
const PaymentsTab = ({ payments, loading }) => {
  if (loading) return <p className="text-gray-400 text-sm">Loading payments...</p>;

  return (
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-4">My Payments</h2>
      {payments.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <MdPayment className="text-5xl mx-auto mb-2" />
          <p>No payment history yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {payments.map((p) => (
            <div key={p._id} className="bg-white border rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800">{p.course?.title || "Course"}</p>
                {p.razorpay_payment_id && (
                  <p className="text-xs text-gray-400 font-mono mt-1">{p.razorpay_payment_id}</p>
                )}
                <p className="text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-emerald-600">₹{p.course?.price || "—"}</p>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Paid</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Main Dashboard ────────────────────────────────────────
const UserDashboard = () => {
  const { user, logoutUser } = useContext(UserContext);
  const navigate = useNavigate();

  const [activeTab,       setActiveTab]       = useState("home");
  const [courses,         setCourses]         = useState([]);
  const [payments,        setPayments]        = useState([]);
  const [coursesLoading,  setCoursesLoading]  = useState(true);
  const [paymentsLoading, setPaymentsLoading] = useState(true);

  // Fetch user's courses and payments on mount
  useEffect(() => {
    if (!user) return;

    getMyCourses()
      .then(({ data }) => setCourses(data.courses || []))
      .catch(() => setCourses([]))
      .finally(() => setCoursesLoading(false));

    getMyPayments()
      .then(({ data }) => setPayments(data.payments || []))
      .catch(() => setPayments([]))
      .finally(() => setPaymentsLoading(false));
  }, [user]);

  const handleLogout = async () => {
    await logoutUser();
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <UserSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      <main className="flex-1 p-6 overflow-y-auto">
        {activeTab === "home"     && <OverviewTab user={user} courses={courses} payments={payments} />}
        {activeTab === "courses"  && <CoursesTab courses={courses} loading={coursesLoading} />}
        {activeTab === "live"     && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">Live Classes</h2>
            <LiveClassesSection />
          </div>
        )}
        {activeTab === "payments" && <PaymentsTab payments={payments} loading={paymentsLoading} />}
        {activeTab === "profile"  && <Profile user={user} />}
      </main>
    </div>
  );
};

export default UserDashboard;
