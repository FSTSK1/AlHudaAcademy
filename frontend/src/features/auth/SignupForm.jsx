import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";
import useAuth from "./useAuth";

// ── Moved OUTSIDE SignupForm to prevent remount on every render ──
const InputField = ({ type, name, placeholder, icon, value, onChange, onFocus, onBlur, focusedField, error, errorMsg }) => {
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
        autoComplete={
          name === "email" ? "email" :
          name === "name"  ? "name"  :
          "new-password"
        }
        className={`w-full border-2 rounded-xl px-10 py-3 outline-none transition-all duration-200 bg-white
          ${isFocused ? "border-emerald-500 shadow-lg ring-2 ring-emerald-200" : "border-gray-200 hover:border-emerald-300"}
          ${hasError ? "border-red-400" : ""}
        `}
      />
      {hasError && errorMsg && (
        <p className="text-red-500 text-xs mt-1">{errorMsg}</p>
      )}
    </div>
  );
};

const SignupForm = ({ onError }) => {
  const {
    formData, loading, showPassword, focusedField, error,
    handleChange, handleSubmit, setShowPassword, setFocusedField,
  } = useAuth({ isLogin: false, onError });

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>

      {/* Full Name */}
      <InputField
        type="text"
        name="name"
        placeholder="Full Name"
        icon={<FaUser className="text-sm" />}
        value={formData.name}
        onChange={handleChange}
        onFocus={setFocusedField}
        onBlur={setFocusedField}
        focusedField={focusedField}
        error={error}
        errorMsg="Full name is required"
      />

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
        errorMsg="Email is required"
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
          placeholder="Password (min. 6 characters)"
          autoComplete="new-password"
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

        {/* Password strength hint */}
        {formData.userPwd && formData.userPwd.length < 6 && (
          <p className="text-amber-500 text-xs mt-1">Password must be at least 6 characters</p>
        )}
        {error && !formData.userPwd && (
          <p className="text-red-500 text-xs mt-1">Password is required</p>
        )}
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
            <span>Creating account...</span>
          </>
        ) : (
          <>
            <span>Create Account</span>
            <FaArrowRight className="text-sm" />
          </>
        )}
      </button>
    </form>
  );
};

export default SignupForm;
