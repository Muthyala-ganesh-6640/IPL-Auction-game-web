import { NavLink, useNavigate } from "react-router-dom";
import { useAuctionStore } from "../store/auctionStore";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuctionStore();

  const doLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <header className="border-b border-cyan-400/20 bg-slate-950/60 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <h1 className="text-lg font-bold tracking-wide text-cyan-300">Cricket Auction Arena</h1>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/auction">Live Auction</NavLink>
          <NavLink to="/team">Team Squad</NavLink>
          <NavLink to="/results">Results</NavLink>
          {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          {user?.role === "admin" && <NavLink to="/admin/players">Players</NavLink>}
          <button onClick={doLogout} className="rounded bg-cyan-500 px-3 py-1 text-slate-950 font-semibold">Logout</button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
