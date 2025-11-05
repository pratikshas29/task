import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Loader from "../common/Loader";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    // Check if authentication is not loading and user is not authenticated
    if (!loading.login && !loading.register && !isAuthenticated) {
      // Redirect to login page with return URL
      navigate("/login", { state: { from: location.pathname }, replace: true });
    }
  }, [isAuthenticated, loading.login, loading.register, navigate, location.pathname]);

  // Show loader while checking authentication
  if (loading.login || loading.register) {
    return <Loader />;
  }

  // Don't render if not authenticated (redirect will happen)
  if (!isAuthenticated) {
    return null;
  }

  return children;
};

export default ProtectedRoute;