import { useState, useEffect, useCallback } from "react";
import { getAllPayments } from "../../api/paymentApi";
import toast from "react-hot-toast";
import {
  Search, RefreshCw, Eye, X,
  TrendingUp, CreditCard, Users, CheckCircle,
  Clock, XCircle, Filter,
} from "lucide-react";

// ── Helpers ───────────────────────────────────────────────
const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const fmtFull = (d) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

const STATUS_STYLE = {
  success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  pending: "bg-amber-50  text-amber-700  border border-amber-200",
  failed:  "bg-red-50    text-red-600    border border-red-200",
};

const STATUS_ICON = {
  success: <CheckCircle className="w-3 h-3" />,
  pending: <Clock       className="w-3 h-3" />,
  failed:  <XCircle     className="w-3 h-3" />,
};

// ── Skeleton ──────────────────────────────────────────────
const Skeleton = () => (
  <tr>
    {[...Array(6)].map((_, i) => (
      <td key={i} className="px-5 py-4">
        <div className="h-4 bg-gray-200 rounded animate-pulse" />
      </td>
    ))}
  </tr>
);

// ── Stat Card ─────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, color, loading }) => (
  <div className={`bg-white rounded-2xl border p-5 ${color}`}>
    {loading ? (
      <div className="space-y-2">
        <div className="h-7 w-24 bg-gray-200 rounded animate-pulse" />
        <div className="h-3 w-16 bg-gray-200 rounded animate-pulse" />
      </div>
    ) : (
      <>
        <div className="flex items-center justify-between mb-2">
          <Icon className="w-5 h-5 opacity-60" />
        </div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-xs opacity-70 mt-0.5">{label}</p>
      </>
    )}
  </div>
);

// ── Detail Modal ──────────────────────────────────────────
const DetailModal = ({ payment, onClose }) => (
  <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
    onClick={onClose}>
    <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden"
      onClick={(e) => e.stopPropagation()}>

      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <h2 className="font-semibold text-gray-800">Payment Details</h2>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="px-6 py-5 space-y-0">
        {[
          ["Student",    payment.user?.name],
          ["Email",      payment.user?.email],
          ["Course",     payment.course?.title],
          ["Amount",     `₹${payment.amount?.toLocaleString()}`],
          ["Status",     payment.status],
          ["Method",     payment.paymentMethod || "Razorpay"],
          ["Order ID",   payment.razorpay_order_id],
          ["Payment ID", payment.razorpay_payment_id || "—"],
          ["Date",       fmtFull(payment.createdAt)],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between items-start py-3 border-b border-gray-50 last:border-0">
            <span className="text-sm text-gray-500 flex-shrink-0 w-28">{label}</span>
            <span className={`text-sm font-medium text-right break-all max-w-[220px]
              ${label === "Status" ? `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${STATUS_STYLE[value]}` : "text-gray-800"}`}>
              {label === "Status" ? <>{STATUS_ICON[value]} {value}</> : value}
            </span>
          </div>
        ))}
      </div>

      <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100">
        <button onClick={onClose}
          className="w-full py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-sm font-medium transition-colors">
          Close
        </button>
      </div>
    </div>
  </div>
);

// ── Main ──────────────────────────────────────────────────
const ManagePayments = () => {
  const [payments,  setPayments]  = useState([]);
  const [stats,     setStats]     = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [selected,  setSelected]  = useState(null);

  // Filters
  const [search,    setSearch]    = useState("");
  const [status,    setStatus]    = useState("all");
  const [from,      setFrom]      = useState("");
  const [to,        setTo]        = useState("");
  const [showFilter, setShowFilter] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (status !== "all") params.status = status;
      if (from)   params.from   = from;
      if (to)     params.to     = to;
      if (search) params.search = search;

      const { data } = await getAllPayments(params);
      setPayments(data.payments || []);
      setStats(data.stats || null);
    } catch {
      toast.error("Failed to load payments");
    } finally {
      setLoading(false);
    }
  }, [status, from, to, search]);

  useEffect(() => { load(); }, [load]);

  const clearFilters = () => {
    setStatus("all");
    setFrom("");
    setTo("");
    setSearch("");
  };

  const hasFilters = status !== "all" || from || to || search;

  return (
    <div className="space-y-6">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {stats ? `${stats.total} transactions` : "Loading..."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {hasFilters && (
            <button onClick={clearFilters}
              className="px-3 py-2 text-sm text-red-600 border border-red-200 rounded-xl
                hover:bg-red-50 transition-colors">
              Clear filters
            </button>
          )}
          <button onClick={() => setShowFilter(p => !p)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition-colors
              ${showFilter ? "bg-emerald-600 text-white border-emerald-600" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button onClick={load}
            className="w-9 h-9 rounded-xl border border-gray-200 bg-white flex items-center justify-center
              text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard loading={loading} icon={TrendingUp}   label="Total Revenue"    value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`}  color="border-emerald-200 text-emerald-700" />
        <StatCard loading={loading} icon={CreditCard}   label="Transactions"     value={stats?.total || 0}           color="border-gray-200 text-gray-700" />
        <StatCard loading={loading} icon={Users}        label="Unique Students"  value={stats?.uniqueStudents || 0}  color="border-blue-200 text-blue-700" />
        <StatCard loading={loading} icon={CheckCircle}  label="Success Rate"     value={stats?.total ? `${Math.round((stats.successCount / stats.total) * 100)}%` : "—"} color="border-purple-200 text-purple-700" />
      </div>

      {/* ── Status pills ── */}
      <div className="flex gap-2 flex-wrap">
        {[
          { key: "all",     label: "All",     count: stats?.total },
          { key: "success", label: "Success", count: stats?.successCount },
          { key: "pending", label: "Pending", count: stats?.pendingCount },
          { key: "failed",  label: "Failed",  count: stats?.failedCount },
        ].map(({ key, label, count }) => (
          <button key={key} onClick={() => setStatus(key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-all
              ${status === key
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
            {label}
            {count !== undefined && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full
                ${status === key ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500"}`}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Filter panel ── */}
      {showFilter && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Name, email, course, ID..."
                  className="w-full pl-9 pr-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none
                    focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                From Date
              </label>
              <input type="date" value={from} onChange={(e) => setFrom(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none
                  focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 block">
                To Date
              </label>
              <input type="date" value={to} onChange={(e) => setTo(e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none
                  focus:ring-2 focus:ring-emerald-500 focus:border-transparent" />
            </div>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {["Student", "Course", "Amount", "Status", "Date", ""].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(5)].map((_, i) => <Skeleton key={i} />)
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400">
                    <CreditCard className="w-10 h-10 mx-auto mb-3 opacity-30" />
                    <p className="font-medium">No payments found</p>
                    {hasFilters && (
                      <button onClick={clearFilters} className="mt-2 text-emerald-600 text-sm hover:underline">
                        Clear filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50/50 transition-colors group">
                    {/* Student */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center
                          text-emerald-700 font-bold text-xs flex-shrink-0">
                          {p.user?.name?.[0]?.toUpperCase() ?? "?"}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{p.user?.name ?? "—"}</p>
                          <p className="text-xs text-gray-400 truncate">{p.user?.email}</p>
                        </div>
                      </div>
                    </td>

                    {/* Course */}
                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-700 truncate max-w-[160px]">{p.course?.title ?? "—"}</p>
                      {p.course?.category && (
                        <span className="text-xs bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded mt-0.5 inline-block">
                          {p.course.category}
                        </span>
                      )}
                    </td>

                    {/* Amount */}
                    <td className="px-5 py-4">
                      <p className="text-sm font-bold text-emerald-600">₹{p.amount?.toLocaleString()}</p>
                      <p className="text-xs text-gray-400 capitalize">{p.paymentMethod}</p>
                    </td>

                    {/* Status */}
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-semibold
                        px-2.5 py-1 rounded-full ${STATUS_STYLE[p.status]}`}>
                        {STATUS_ICON[p.status]}
                        {p.status}
                      </span>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-4 text-sm text-gray-500 whitespace-nowrap">
                      {fmt(p.createdAt)}
                    </td>

                    {/* Action */}
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setSelected(p)}
                        className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center
                          hover:bg-blue-100 transition-colors opacity-0 group-hover:opacity-100">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {!loading && payments.length > 0 && (
          <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/50">
            <p className="text-xs text-gray-400">
              Showing {payments.length} transaction{payments.length !== 1 ? "s" : ""}
              {hasFilters ? " (filtered)" : ""}
            </p>
          </div>
        )}
      </div>

      {/* ── Detail Modal ── */}
      {selected && <DetailModal payment={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default ManagePayments;
