import { Navigate } from "react-router-dom";
import { useAuctionStore } from "../store/auctionStore";

const ProtectedRoute = ({ children, role }) => {
  const { token, user } = useAuctionStore();

  if (!token) return <Navigate to="/auth" replace />;
  if (role && user?.role !== role) return <Navigate to="/dashboard" replace />;

  return children;
};

export default ProtectedRoute;
