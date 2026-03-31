import { useEffect } from "react";
import { useAuctionStore } from "../store/auctionStore";
import { toCrore } from "../utils/formatters";

const UserDashboard = () => {
  const { user, fetchMe, notifications } = useAuctionStore();

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  return (
    <main className="mx-auto max-w-6xl p-4">
      <h2 className="text-2xl font-bold">Welcome, {user?.name}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-slate-900/70 p-4">
          <p className="text-slate-300">Remaining Budget</p>
          <p className="text-2xl font-bold text-cyan-300">{toCrore(user?.budget || 0)}</p>
        </div>
        <div className="rounded-xl bg-slate-900/70 p-4">
          <p className="text-slate-300">Squad Size</p>
          <p className="text-2xl font-bold text-cyan-300">{user?.teamPlayers?.length || 0} / 15</p>
        </div>
        <div className="rounded-xl bg-slate-900/70 p-4">
          <p className="text-slate-300">Role</p>
          <p className="text-2xl font-bold text-cyan-300 uppercase">{user?.role}</p>
        </div>
      </div>

      <section className="mt-6 rounded-xl bg-slate-900/70 p-4">
        <h3 className="mb-2 font-semibold">Latest Announcements</h3>
        <div className="space-y-1 text-sm">
          {notifications.map((item, idx) => <p key={idx}>- {item}</p>)}
          {!notifications.length && <p className="text-slate-400">No announcements yet.</p>}
        </div>
      </section>
    </main>
  );
};

export default UserDashboard;
