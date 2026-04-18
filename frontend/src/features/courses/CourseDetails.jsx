import { useEffect, useState, useCallback, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSingleCourse } from "../../api/courseApi";
import { createOrder, verifyPayment } from "../../api/paymentApi";
import { useUser } from "../../context/UserContext";
import { imgUrl } from "../../utils/imgUrl";
import toast from "react-hot-toast";

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuth, loading: userLoading } = useUser();

  const [course,     setCourse]     = useState(null);
  const [loading,    setLoading]    = useState(true);
  const [btnLoading, setBtnLoading] = useState(false);

  // Prevents opening Razorpay modal twice on double-click
  const rzpOpened = useRef(false);

  // Fetch course data on mount
  useEffect(() => {
    getSingleCourse(id)
      .then(({ data }) => setCourse(data.course))
      .catch(() => toast.error("Failed to load course"))
      .finally(() => setLoading(false));
  }, [id]);


  // 🔥 Auto trigger enroll after login
useEffect(() => {
  const pendingEnroll = localStorage.getItem("pendingEnroll");

  if (user && pendingEnroll === id && !course?.isEnrolled) {
    handleEnroll(); // 🔥 Razorpay open
    localStorage.removeItem("pendingEnroll");
  }
}, [user, id, course]);

  // Handle enroll button click
  const handleEnroll = useCallback(async () => {
    if (btnLoading || userLoading) return;

    // Redirect to login if not authenticated

    // if (!user) {
    //   navigate("/auth", { state: { from: `/course/${id}` } });
    //   return;
    // }
if (!user) {
  console.log("Saving pendingEnroll:", id); // debug
  localStorage.setItem("pendingEnroll", id); // 🔥 MUST
  navigate("/auth");
  return;
}

    // Already enrolled — go to course content
    if (course?.isEnrolled) {
      navigate(`/course/${id}/learn`);
      return;
    }

    try {
      setBtnLoading(true);

      // Step 1: Create Razorpay order on backend
      const { data } = await createOrder(id);
      if (!data?.order) throw new Error("Order not created");

      if (!window.Razorpay) {
        toast.error("Payment SDK not loaded. Please refresh.");
        return;
      }

      if (rzpOpened.current) return;
      rzpOpened.current = true;

      // Step 2: Open Razorpay checkout
      new window.Razorpay({
        key:         import.meta.env.VITE_RAZORPAY_KEY,
        amount:      data.order.amount,
        currency:    "INR",
        name:        "AlHuda Academy",
        description: data.course.title,
        order_id:    data.order.id,
        prefill:     { name: user?.name, email: user?.email },
        theme:       { color: "#059669" },

        // Step 3: Verify payment on backend after success
        handler: async (response) => {
          try {
            const res = await verifyPayment(id, response);
            if (res.data.success) {
              toast.success("Enrollment Successful 🎉");
              setCourse((prev) => ({ ...prev, isEnrolled: true }));
              navigate("/payment-success");
            } else {
              toast.error(res.data.message);
            }
          } catch {
            toast.error("Payment verification failed. Contact support.");
          } finally {
            rzpOpened.current = false;
          }
        },

        modal: { ondismiss: () => { rzpOpened.current = false; } },
      }).open();

    } catch (err) {
      toast.error(err?.response?.data?.message || "Something went wrong");
    } finally {
      setBtnLoading(false);
    }
  }, [user, course, id, navigate, btnLoading, userLoading]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600" />
    </div>
  );

  if (!course) return (
    <div className="text-center mt-20">
      <h2 className="text-2xl font-bold text-gray-700">Course Not Found</h2>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero banner */}
      <div className="bg-emerald-700 text-white p-10">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs bg-white/20 px-3 py-1 rounded-full mb-3 inline-block">
            {course.category}
          </span>
          <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
          <p className="text-emerald-100 mb-2">{course.description}</p>
          <p className="text-sm font-medium">Instructor: {course.createdBy}</p>
        </div>
      </div>

      {/* Course content */}
      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">

        {/* Course image */}
        <div>
          <img
            src={imgUrl(course.image)}
            alt={course.title}
            className="rounded-xl w-full object-cover"
            onError={(e) => { e.target.src = "https://placehold.co/600x400?text=Course"; }}
          />
        </div>

        {/* Course info + enroll card */}
        <div className="bg-white p-6 rounded-xl shadow space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">{course.title}</h2>
          <p className="text-gray-600">{course.description}</p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400 mb-1">Category</p>
              <p className="font-medium text-gray-700">{course.category}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400 mb-1">Duration</p>
              <p className="font-medium text-gray-700">{course.duration} hours</p>
            </div>
          </div>

          <p className="text-3xl font-bold text-emerald-600">₹{course.price}</p>

          <button
            onClick={handleEnroll}
            disabled={btnLoading || userLoading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 disabled:opacity-50 transition-colors"
          >
            {btnLoading
              ? "Processing..."
              : course?.isEnrolled
              ? "Go to Course 🎓"
              : !isAuth
              ? "Login to Enroll 🔐"
              : "Enroll Now 🚀"}
          </button>

          {!isAuth && (
            <p className="text-xs text-center text-gray-400">
              You need to{" "}
              <button onClick={() => navigate("/auth")} className="text-emerald-600 underline">
                login
              </button>{" "}
              to enroll
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
