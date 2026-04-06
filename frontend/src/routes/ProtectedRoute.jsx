import { Navigate, useLocation } from "react-router-dom";
import { useUser } from "../context/UserContext";
import Loader from "../components/Loader";

const ProtectedRoute = ({ children }) => {
  const { isAuth, loading } = useUser();
  const location = useLocation();

  if (loading) return <Loader />;
  if (!isAuth) return <Navigate to="/auth" state={{ from: location.pathname }} replace />;
  return children;
};

export default ProtectedRoute;
