import { Link } from "react-router-dom";
import { FaCheckCircle, FaBookOpen, FaHome } from "react-icons/fa";

// Shown after a successful Razorpay payment and enrollment
const PaymentSuccess = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
    <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">

      {/* Success icon */}
      <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <FaCheckCircle className="text-emerald-600 text-4xl" />
      </div>

      <h1 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h1>
      <p className="text-gray-500 mb-8">
        You have been enrolled in the course. Start learning right away!
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/dashboard"
          className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
        >
          <FaBookOpen /> My Courses
        </Link>
        <Link
          to="/"
          className="flex items-center justify-center gap-2 border border-gray-200 text-gray-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
        >
          <FaHome /> Home
        </Link>
      </div>
    </div>
  </div>
);

export default PaymentSuccess;
