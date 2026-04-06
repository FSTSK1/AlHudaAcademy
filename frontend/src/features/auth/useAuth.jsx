import { useState, useContext } from "react";
import { UserContext } from "../../context/UserContext";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const useAuth = ({ isLogin, onError } = {}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginUser, registerUser } = useContext(UserContext);

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [focusedField, setFocusedField] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", userPwd: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError("");
    if (onError) onError("");
  };

  const notify = (msg) => {
    setError(msg);
    if (onError) onError(msg);
    toast.error(msg);
  };

  const validateForm = () => {
    const { name, email, userPwd } = formData;
    if (!isLogin && !name.trim()) return notify("Full name is required"), false;
    if (!email.trim()) return notify("Email is required"), false;
    if (!EMAIL_REGEX.test(email)) return notify("Please enter a valid email address"), false;
    if (!userPwd.trim()) return notify("Password is required"), false;
    if (!isLogin && userPwd.length < 6) return notify("Password must be at least 6 characters"), false;
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      const credentials = { email: formData.email, password: formData.userPwd };
      let res;

      if (isLogin) {
        res = await loginUser(credentials);
      } else {
        await registerUser({ name: formData.name, ...credentials });
        toast.success("Account created 🎉");
        res = await loginUser(credentials);
      }

      if (!res) return;
      toast.success("Login successful ✅");

      navigate(res?.user?.role === "admin" ? "/admin/dashboard" : (location.state?.from || "/dashboard"));
    } catch (err) {
      const msg = err?.response?.data?.message || "Something went wrong";
      notify(msg);
    } finally {
      setLoading(false);
    }
  };

  return { formData, loading, showPassword, focusedField, error, handleChange, handleSubmit, setShowPassword, setFocusedField };
};

export default useAuth;
