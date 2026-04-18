import { useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useUser } from "../../context/UserContext";

// ── Moved OUTSIDE LoginForm to prevent remount on every render ──
const InputField = ({ type, name, placeholder, icon, value, onChange, onFocus, onBlur, focusedField, error }) => {
  const isFocused = focusedField === name;
  const hasError  = error && !value;

  return (
    <div className="relative group">
      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-emerald-600 transition-colors">
        {icon}
      </div>
      <input
        type={type}
        name={name}
        required
        value={value}
        onChange={onChange}
        onFocus={() => onFocus(name)}
        onBlur={() => onBlur(null)}
        placeholder={placeholder}
        autoComplete={name === "email" ? "email" : "current-password"}
        className={`w-full border-2 rounded-xl px-10 py-3 outline-none transition-all duration-200 bg-white
          ${isFocused ? "border-emerald-500 shadow-lg ring-2 ring-emerald-200" : "border-gray-200 hover:border-emerald-300"}
          ${hasError ? "border-red-400" : ""}
        `}
      />
      {hasError && (
        <p className="text-red-500 text-xs mt-1">
          {name === "email" ? "Email is required" : "Password is required"}
        </p>
      )}
    </div>
  );
};

const LoginForm = ({ onError }) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const {
    formData, loading, showPassword, focusedField, error,
    handleChange, handleSubmit, setShowPassword, setFocusedField,
  } = useAuth({ isLogin: true, onError });

 useEffect(() => {
  if (user) {
    const pendingEnroll = localStorage.getItem("pendingEnroll");

    if (pendingEnroll) {
      navigate(`/course/${pendingEnroll}`);
      localStorage.removeItem("pendingEnroll");
    } else {
      if (user.role === "admin") {
        navigate("/admin/dashboard"); // 🔥 admin
      } else {
        navigate("/dashboard"); // 👤 user
      }
    }
  }
}, [user]);
  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>

      {/* Email */}
      <InputField
        type="email"
        name="email"
        placeholder="Email Address"
        icon={<FaEnvelope className="text-sm" />}
        value={formData.email}
        onChange={handleChange}
        onFocus={setFocusedField}
        onBlur={setFocusedField}
        focusedField={focusedField}
        error={error}
      />

      {/* Password */}
      <div className="relative group">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-emerald-600 transition-colors">
          <FaLock className="text-sm" />
        </div>
        <input
          type={showPassword ? "text" : "password"}
          name="userPwd"
          required
          value={formData.userPwd}
          onChange={handleChange}
          onFocus={() => setFocusedField("userPwd")}
          onBlur={() => setFocusedField(null)}
          placeholder="Password"
          autoComplete="current-password"
          className={`w-full border-2 rounded-xl px-10 py-3 outline-none transition-all duration-200 bg-white
            ${focusedField === "userPwd" ? "border-emerald-500 shadow-lg ring-2 ring-emerald-200" : "border-gray-200 hover:border-emerald-300"}
            ${error && !formData.userPwd ? "border-red-400" : ""}
          `}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors"
          tabIndex={-1}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </button>
        {error && !formData.userPwd && (
          <p className="text-red-500 text-xs mt-1">Password is required</p>
        )}
      </div>

      {/* Forgot Password */}
      <div className="text-right">
        <button
          type="button"
          onClick={() => navigate("/forgot-password")}
          className="text-sm text-emerald-600 hover:text-emerald-700 font-medium hover:underline"
        >
          Forgot Password?
        </button>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Sign In</span>
            <FaArrowRight className="text-sm" />
          </>
        )}
      </button>
    </form>
  );
};

export default LoginForm;
