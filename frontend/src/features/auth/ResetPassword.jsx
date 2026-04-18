import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { FaLock, FaEye, FaEyeSlash, FaArrowLeft } from "react-icons/fa";
import toast from "react-hot-toast";
import { resetPassword } from "../../api/authApi";

const strengthLevels = [
  { label: "Weak",   color: "bg-red-400",    min: 1 },
  { label: "Fair",   color: "bg-yellow-400", min: 2 },
  { label: "Good",   color: "bg-blue-400",   min: 3 },
  { label: "Strong", color: "bg-emerald-500", min: 4 },
];

const getStrength = (pwd) => {
  let score = 0;
  if (pwd.length >= 8)          score++;
  if (/[A-Z]/.test(pwd))        score++;
  if (/[0-9]/.test(pwd))        score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  return score;
};

const ResetPassword = () => {
  const [form, setForm]             = useState({ newPassword: "", confirmPassword: "" });
  const [show, setShow]             = useState({ new: false, confirm: false });
  const [loading, setLoading]       = useState(false);
  const navigate                    = useNavigate();
  const location                    = useLocation();
  const resetToken                  = location.state?.resetToken;

  useEffect(() => {
    if (!resetToken) navigate("/forgot-password", { replace: true });
  }, [resetToken, navigate]);

  const strength = getStrength(form.newPassword);
  const level    = strengthLevels[Math.min(strength - 1, 3)];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newPassword.length < 8)
      return toast.error("Password must be at least 8 characters");
    if (form.newPassword !== form.confirmPassword)
      return toast.error("Passwords do not match");

    setLoading(true);
    try {
      const { data } = await resetPassword({ resetToken, newPassword: form.newPassword, confirmPassword: form.confirmPassword });
      toast.success(data.message);
      navigate("/auth");
    } catch (err) {
      toast.error(err.response?.data?.message || "Reset failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-green-50 to-emerald-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        <Link to="/auth" className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-sm mb-6">
          <FaArrowLeft /> Back to Login
        </Link>

        <h2 className="text-2xl font-bold text-gray-800 mb-1">Reset Password</h2>
        <p className="text-gray-500 text-sm mb-6">Choose a strong new password.</p>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* New Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" />
            <input
              type={show.new ? "text" : "password"}
              placeholder="New Password"
              value={form.newPassword}
              onChange={(e) => setForm({ ...form, newPassword: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-xl pl-10 pr-10 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
            />
            <button type="button" onClick={() => setShow({ ...show, new: !show.new })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600">
              {show.new ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Password strength bar */}
          {form.newPassword && (
            <div className="space-y-1">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i <= strength ? level.color : "bg-gray-200"}`} />
                ))}
              </div>
              <p className="text-xs text-gray-500">Strength: <span className="font-medium">{level?.label}</span></p>
            </div>
          )}

          {/* Confirm Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400" />
            <input
              type={show.confirm ? "text" : "password"}
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
              className="w-full border-2 border-gray-200 rounded-xl pl-10 pr-10 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all"
            />
            <button type="button" onClick={() => setShow({ ...show, confirm: !show.confirm })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600">
              {show.confirm ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* Match indicator */}
          {form.confirmPassword && (
            <p className={`text-xs ${form.newPassword === form.confirmPassword ? "text-emerald-600" : "text-red-500"}`}>
              {form.newPassword === form.confirmPassword ? "✓ Passwords match" : "✗ Passwords do not match"}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> Resetting...</>
            ) : "Reset Password"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
