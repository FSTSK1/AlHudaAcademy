import { useEffect, useState } from "react";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Line, Doughnut } from "react-chartjs-2";
import {
  Users, BookOpen, GraduationCap, TrendingUp,
  ArrowUpRight, ArrowDownRight, RefreshCw,
} from "lucide-react";
import { getAdminStats } from "../../api/adminApi";
import { getAllPayments } from "../../api/paymentApi";
import { getAdminCourses } from "../../api/courseApi";
import { getAllUsers } from "../../api/adminApi";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

// ── Skeleton ─────────────────────────────────────────────
const Skeleton = ({ className }) => (
  <div className={`animate-pulse bg-gray-200 rounded-xl ${className}`} />
);

// ── Stat Card ─────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, sub, color, trend, loading }) => {
  if (loading) return <Skeleton className="h-32" />;
  const up = trend >= 0;
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full
          ${up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
          {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {Math.abs(trend)}%
        </span>
      </div>
      <p className="text-2xl font-bold text-gray-800">{value?.toLocaleString() ?? "—"}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
};

// ── Chart options ─────────────────────────────────────────
const lineOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    y: { beginAtZero: true, grid: { color: "#f3f4f6" }, ticks: { color: "#9ca3af", font: { size: 11 } } },
    x: { grid: { display: false }, ticks: { color: "#9ca3af", font: { size: 11 } } },
  },
};

const doughnutOpts = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: "bottom", labels: { padding: 16, font: { size: 12 } } } },
  cutout: "70%",
};

// ── Main ──────────────────────────────────────────────────
const AdminDashboard = () => {
  const [stats,    setStats]    = useState(null);
  const [payments, setPayments] = useState([]);
  const [courses,  setCourses]  = useState([]);
  const [users,    setUsers]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [error,    setError]    = useState(null);

  const load = () => {
    setLoading(true);
    setError(null);
    Promise.all([
      getAdminStats(),
      getAllPayments(),
      getAdminCourses(),
      getAllUsers(),
    ])
      .then(([s, p, c, u]) => {
        setStats(s.data.stats);
        setPayments(p.data.payments || []);
        setCourses(c.data.courses   || []);
        setUsers(u.data.users       || []);
      })
      .catch(() => setError("Failed to load dashboard data"))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  // ── Derived chart data ────────────────────────────────
  // Enrollments per month (last 6 months) from payments
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const now = new Date();
  const last6 = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return { label: months[d.getMonth()], month: d.getMonth(), year: d.getFullYear() };
  });

  const enrollmentData = last6.map(({ month, year }) =>
    payments.filter(p => {
      const d = new Date(p.createdAt);
      return d.getMonth() === month && d.getFullYear() === year;
    }).length
  );

  const revenueData = last6.map(({ month, year }) =>
    payments
      .filter(p => { const d = new Date(p.createdAt); return d.getMonth() === month && d.getFullYear() === year; })
      .reduce((sum, p) => sum + (p.course?.price || 0), 0)
  );

  // Category distribution from courses
  const catMap = courses.reduce((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});
  const catLabels = Object.keys(catMap);
  const catValues = Object.values(catMap);
  const catColors = ["#10b981","#3b82f6","#f59e0b","#8b5cf6","#ef4444","#06b6d4","#f97316"];

  const totalRevenue = payments.reduce((s, p) => s + (p.course?.price || 0), 0);

  // Recent 5 payments
  const recentPayments = [...payments]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Recent 5 users
  const recentUsers = [...users]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  if (error)
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <p className="text-red-500 font-medium">{error}</p>
        <button onClick={load}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm hover:bg-emerald-700 transition-colors">
          <RefreshCw className="w-4 h-4" /> Retry
        </button>
      </div>
    );

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <button onClick={load}
          className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-colors shadow-sm">
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard loading={loading} icon={Users}         label="Total Users"       value={stats?.totalUsers}       color="bg-blue-500"    trend={12} sub="Registered accounts" />
        <StatCard loading={loading} icon={BookOpen}      label="Total Courses"     value={stats?.totalCourses}     color="bg-emerald-500" trend={8}  sub="Published courses" />
        <StatCard loading={loading} icon={GraduationCap} label="Total Enrollments" value={stats?.totalEnrollments} color="bg-purple-500"  trend={15} sub="Active enrollments" />
        <StatCard loading={loading} icon={TrendingUp}    label="Total Revenue"     value={`₹${totalRevenue.toLocaleString()}`} color="bg-amber-500" trend={payments.length > 0 ? 20 : 0} sub="From all payments" />
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Enrollment trend */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold text-gray-800">Enrollment Trend</h2>
              <p className="text-xs text-gray-400 mt-0.5">New enrollments over last 6 months</p>
            </div>
            <span className="text-xs bg-emerald-50 text-emerald-600 font-semibold px-2 py-1 rounded-full">
              {enrollmentData.reduce((a, b) => a + b, 0)} total
            </span>
          </div>
          {loading ? <Skeleton className="h-52" /> : (
            <div className="h-52">
              <Line
                data={{
                  labels: last6.map(m => m.label),
                  datasets: [{
                    label: "Enrollments",
                    data: enrollmentData,
                    borderColor: "#10b981",
                    backgroundColor: "rgba(16,185,129,0.08)",
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: "#10b981",
                    pointRadius: 4,
                  }],
                }}
                options={lineOpts}
              />
            </div>
          )}
        </div>

        {/* Category distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <div className="mb-4">
            <h2 className="font-semibold text-gray-800">Course Categories</h2>
            <p className="text-xs text-gray-400 mt-0.5">Distribution by category</p>
          </div>
          {loading ? <Skeleton className="h-52" /> : catLabels.length === 0 ? (
            <div className="h-52 flex items-center justify-center text-gray-400 text-sm">No courses yet</div>
          ) : (
            <div className="h-52">
              <Doughnut
                data={{
                  labels: catLabels,
                  datasets: [{ data: catValues, backgroundColor: catColors, borderWidth: 0 }],
                }}
                options={doughnutOpts}
              />
            </div>
          )}
        </div>
      </div>

      {/* ── Revenue Chart ── */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-semibold text-gray-800">Revenue Overview</h2>
            <p className="text-xs text-gray-400 mt-0.5">Monthly revenue from course enrollments</p>
          </div>
          <span className="text-xs bg-amber-50 text-amber-600 font-semibold px-2 py-1 rounded-full">
            ₹{totalRevenue.toLocaleString()} total
          </span>
        </div>
        {loading ? <Skeleton className="h-48" /> : (
          <div className="h-48">
            <Line
              data={{
                labels: last6.map(m => m.label),
                datasets: [{
                  label: "Revenue (₹)",
                  data: revenueData,
                  borderColor: "#f59e0b",
                  backgroundColor: "rgba(245,158,11,0.08)",
                  fill: true,
                  tension: 0.4,
                  pointBackgroundColor: "#f59e0b",
                  pointRadius: 4,
                }],
              }}
              options={lineOpts}
            />
          </div>
        )}
      </div>

      {/* ── Bottom Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Recent Payments */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">Recent Payments</h2>
            <span className="text-xs text-gray-400">{payments.length} total</span>
          </div>
          {loading ? (
            <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
          ) : recentPayments.length === 0 ? (
            <div className="py-10 text-center text-gray-400 text-sm">No payments yet</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {recentPayments.map((p) => (
                <div key={p._id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-xs flex-shrink-0">
                      {p.user?.name?.[0]?.toUpperCase() ?? "?"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 truncate max-w-[140px]">{p.user?.name ?? "—"}</p>
                      <p className="text-xs text-gray-400 truncate max-w-[140px]">{p.course?.title ?? "—"}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-emerald-600">₹{p.course?.price ?? "—"}</p>
                    <p className="text-xs text-gray-400">{new Date(p.createdAt).toLocaleDateString("en-IN")}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-800">Recent Users</h2>
            <span className="text-xs text-gray-400">{users.length} total</span>
          </div>
          {loading ? (
            <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
          ) : recentUsers.length === 0 ? (
            <div className="py-10 text-center text-gray-400 text-sm">No users yet</div>
          ) : (
            <div className="divide-y divide-gray-50">
              {recentUsers.map((u) => (
                <div key={u._id} className="flex items-center justify-between px-5 py-3 hover:bg-gray-50/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs flex-shrink-0">
                      {u.name?.[0]?.toUpperCase() ?? "?"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800">{u.name}</p>
                      <p className="text-xs text-gray-400 truncate max-w-[160px]">{u.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                      u.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-emerald-100 text-emerald-700"
                    }`}>
                      {u.role}
                    </span>
                    <p className="text-xs text-gray-400 mt-0.5">{new Date(u.createdAt).toLocaleDateString("en-IN")}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Top Courses ── */}
      {!loading && courses.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50">
            <h2 className="font-semibold text-gray-800">All Courses</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  {["Course", "Category", "Instructor", "Price", "Duration"].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {courses.slice(0, 5).map(c => (
                  <tr key={c._id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <img src={`http://localhost:5000/${c.image}`} alt={c.title}
                          className="w-9 h-9 rounded-lg object-cover flex-shrink-0"
                          onError={e => { e.target.src = "https://placehold.co/40x40?text=C"; }} />
                        <span className="text-sm font-medium text-gray-800 truncate max-w-[160px]">{c.title}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">{c.category}</span>
                    </td>
                    <td className="px-5 py-3 text-sm text-gray-600">{c.createdBy}</td>
                    <td className="px-5 py-3 text-sm font-semibold text-emerald-600">₹{c.price}</td>
                    <td className="px-5 py-3 text-sm text-gray-500">{c.duration}h</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
