import { useEffect, useState } from "react";
import { getMyPayments } from "../../api/paymentApi";
import { imgUrl } from "../../utils/imgUrl";
import { CreditCard, CheckCircle, Clock, XCircle, BookOpen } from "lucide-react";

const STATUS_STYLE = {
  success: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  pending: "bg-amber-50  text-amber-700  border border-amber-200",
  failed:  "bg-red-50    text-red-600    border border-red-200",
};

const STATUS_ICON = {
  success: <CheckCircle className="w-3.5 h-3.5" />,
  pending: <Clock       className="w-3.5 h-3.5" />,
  failed:  <XCircle     className="w-3.5 h-3.5" />,
};

const fmt = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

const Skeleton = () => (
  <div className="bg-white rounded-2xl border border-gray-100 p-4 flex gap-4 animate-pulse">
    <div className="w-16 h-16 bg-gray-200 rounded-xl flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-1/2" />
      <div className="h-3 bg-gray-200 rounded w-1/3" />
    </div>
  </div>
);

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    getMyPayments()
      .then(({ data }) => setPayments(data.payments || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalSpent = payments
    .filter((p) => p.status === "success")
    .reduce((s, p) => s + (p.amount || 0), 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Payment History</h2>
        <p className="text-gray-500 text-sm mt-0.5">{payments.length} transactions</p>
      </div>

      {/* Summary */}
      {!loading && payments.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            <p className="text-xs text-emerald-600 font-semibold uppercase tracking-wide">Total Spent</p>
            <p className="text-2xl font-bold text-emerald-700 mt-1">₹{totalSpent.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-4">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Courses</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">
              {payments.filter((p) => p.status === "success").length}
            </p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-4 col-span-2 sm:col-span-1">
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide">Last Payment</p>
            <p className="text-sm font-bold text-gray-800 mt-1">
              {payments[0] ? fmt(payments[0].createdAt) : "—"}
            </p>
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => <Skeleton key={i} />)}
        </div>
      ) : payments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-gray-100">
          <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
            <CreditCard className="w-7 h-7 text-gray-400" />
          </div>
          <p className="text-gray-500 font-medium">No payments yet</p>
          <p className="text-gray-400 text-sm mt-1">Enroll in a course to get started</p>
        </div>
      ) : (
        <div className="space-y-3">
          {payments.map((p) => (
            <div key={p._id}
              className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4
                hover:shadow-sm transition-shadow">

              {/* Course thumbnail */}
              {p.course?.image ? (
                <img
                  src={imgUrl(p.course.image)}
                  alt={p.course.title}
                  className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              ) : (
                <div className="w-16 h-16 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-7 h-7 text-emerald-400" />
                </div>
              )}

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 truncate">
                  {p.course?.title ?? "Course"}
                </p>
                {p.course?.category && (
                  <span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded mt-0.5 inline-block">
                    {p.course.category}
                  </span>
                )}
                <p className="text-xs text-gray-400 mt-1 font-mono truncate">
                  {p.razorpay_payment_id || p.razorpay_order_id}
                </p>
              </div>

              {/* Right side */}
              <div className="text-right flex-shrink-0 space-y-1.5">
                <p className="text-lg font-bold text-emerald-600">₹{p.amount?.toLocaleString()}</p>
                <span className={`inline-flex items-center gap-1 text-xs font-semibold
                  px-2 py-0.5 rounded-full ${STATUS_STYLE[p.status]}`}>
                  {STATUS_ICON[p.status]}
                  {p.status}
                </span>
                <p className="text-xs text-gray-400 block">{fmt(p.createdAt)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Payments;
