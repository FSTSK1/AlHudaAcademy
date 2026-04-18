import { Routes, Route } from "react-router-dom";

// Layouts
import MainLayout  from "../layouts/MainLayout";
import AdminLayout from "../layouts/AdminLayout";

// Public pages
import Home           from "../pages/Home";
import About          from "../pages/About";
import Contact        from "../pages/Contact";
import AuthPage       from "../features/auth/AuthPage";
import ForgotPassword from "../features/auth/ForgotPassword";
import VerifyOtp      from "../features/auth/VerifyOtp";
import ResetPassword  from "../features/auth/ResetPassword";
import Courses        from "../features/courses/Courses";
import CourseDetails  from "../features/courses/CourseDetails";
import PaymentSuccess from "../pages/PaymentSuccess";

// User dashboard
import UserDashboard from "../features/user/Dashboard";

// Admin pages
import AdminDashboard from "../features/admin/AdminDashboard";
import ManageCourses  from "../features/admin/course/ManageCourses";
import ManageUsers    from "../features/admin/ManageUsers";
import ManagePayments from "../features/admin/ManagePayments";
import LiveClasses    from "../features/admin/liveclasses/LiveClasses";

// Route guards
import ProtectedRoute from "./ProtectedRoute";
import AdminRoute     from "./AdminRoute";

const AppRoutes = () => (
  <Routes>

    {/* Public routes — with Header + Footer */}
    <Route element={<MainLayout />}>
      <Route path="/"                element={<Home />} />
      <Route path="/courses"         element={<Courses />} />
      <Route path="/course/:id"      element={<CourseDetails />} />
      <Route path="/about"           element={<About />} />
      <Route path="/contact"         element={<Contact />} />
      <Route path="/auth"            element={<AuthPage />} />
      <Route path="/payment-success" element={<PaymentSuccess />} />
    </Route>

    {/* Standalone auth pages — no Header/Footer */}
    <Route path="/forgot-password" element={<ForgotPassword />} />
    <Route path="/verify-otp"      element={<VerifyOtp />} />
    <Route path="/reset-password"  element={<ResetPassword />} />

    {/* User dashboard — no Header/Footer, auth required */}
    <Route
      path="/dashboard"
      element={
        <ProtectedRoute>
          <UserDashboard />
        </ProtectedRoute>
      }
    />

    {/* Admin panel — admin auth required */}
    <Route
      path="/admin"
      element={
        <AdminRoute>
          <AdminLayout />
        </AdminRoute>
      }
    >
      <Route path="dashboard"    element={<AdminDashboard />} />
      <Route path="courses"      element={<ManageCourses />} />
      <Route path="users"        element={<ManageUsers />} />
      <Route path="payments"     element={<ManagePayments />} />
      <Route path="live-classes" element={<LiveClasses />} />
    </Route>

  </Routes>
);

export default AppRoutes;
