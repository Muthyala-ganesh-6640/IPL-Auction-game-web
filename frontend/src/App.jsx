import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import LandingPage from "./pages/LandingPage";
import AuthPage from "./pages/AuthPage";
import UserDashboard from "./pages/UserDashboard";
import LiveAuctionRoom from "./pages/LiveAuctionRoom";
import TeamSquadPage from "./pages/TeamSquadPage";
import AuctionResultPage from "./pages/AuctionResultPage";
import AdminDashboard from "./pages/AdminDashboard";
import PlayerManagementPage from "./pages/PlayerManagementPage";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { useAuctionStore } from "./store/auctionStore";

const Layout = ({ children }) => (
  <>
    <Navbar />
    {children}
  </>
);

function App() {
  const { token, fetchMe, initSocket } = useAuctionStore();

  useEffect(() => {
    if (token) {
      fetchMe().catch(() => {});
      initSocket();
    }
  }, [token, fetchMe, initSocket]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout><UserDashboard /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/auction"
          element={
            <ProtectedRoute>
              <Layout><LiveAuctionRoom /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/team"
          element={
            <ProtectedRoute>
              <Layout><TeamSquadPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/results"
          element={
            <ProtectedRoute>
              <Layout><AuctionResultPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <Layout><AdminDashboard /></Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/players"
          element={
            <ProtectedRoute role="admin">
              <Layout><PlayerManagementPage /></Layout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
