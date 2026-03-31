import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuctionStore } from "../store/auctionStore";
import PlayerCard from "../components/PlayerCard";
import Leaderboard from "../components/Leaderboard";

const AdminDashboard = () => {
  const { players, fetchPlayers, fetchAdminDashboard, teams, initSocket, getSocket } = useAuctionStore();
  const [form, setForm] = useState({ name: "", country: "", role: "Batsman", basePrice: 20000000, image: "" });

  useEffect(() => {
    fetchPlayers();
    fetchAdminDashboard();
    initSocket();
  }, [fetchPlayers, fetchAdminDashboard, initSocket]);

  const addPlayer = async (e) => {
    e.preventDefault();
    await api.post("/admin/players", {
      ...form,
      basePrice: Number(form.basePrice),
      stats: { matches: 0, runs: 0, wickets: 0, strikeRate: 0 },
    });
    setForm({ name: "", country: "", role: "Batsman", basePrice: 20000000, image: "" });
    fetchPlayers();
  };

  const startAuction = (playerId) => getSocket()?.emit("auction:start", { playerId });
  const pause = () => getSocket()?.emit("auction:pause");
  const resume = () => getSocket()?.emit("auction:resume");
  const close = () => getSocket()?.emit("auction:close");
  const reset = async () => {
    await api.post("/admin/reset");
    fetchPlayers();
    fetchAdminDashboard();
  };

  return (
    <main className="mx-auto max-w-7xl p-4">
      <h2 className="text-2xl font-bold text-cyan-300">Admin Dashboard</h2>

      <section className="mt-4 rounded-xl bg-slate-900/70 p-4">
        <h3 className="font-semibold">Auction Controls</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={pause} className="rounded bg-amber-400 px-4 py-2 font-semibold text-slate-900">Pause</button>
          <button onClick={resume} className="rounded bg-emerald-400 px-4 py-2 font-semibold text-slate-900">Resume</button>
          <button onClick={close} className="rounded bg-purple-400 px-4 py-2 font-semibold text-slate-900">Close Current</button>
          <button onClick={reset} className="rounded bg-rose-400 px-4 py-2 font-semibold text-slate-900">Reset Auction</button>
        </div>
      </section>

      <section className="mt-4 rounded-xl bg-slate-900/70 p-4">
        <h3 className="font-semibold">Player Management</h3>
        <form onSubmit={addPlayer} className="mt-3 grid gap-2 md:grid-cols-5">
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="rounded bg-slate-800 p-2" required />
          <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="Country" className="rounded bg-slate-800 p-2" required />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="rounded bg-slate-800 p-2">
            <option>Batsman</option><option>Bowler</option><option>All-rounder</option><option>Wicketkeeper</option>
          </select>
          <input type="number" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} className="rounded bg-slate-800 p-2" />
          <button className="rounded bg-cyan-400 p-2 font-bold text-slate-900">Add Player</button>
        </form>
      </section>

      <section className="mt-4">
        <h3 className="mb-3 font-semibold">Unsold Players</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {players.filter((p) => !p.sold).map((player) => (
            <PlayerCard
              key={player._id}
              player={player}
              action={<button onClick={() => startAuction(player._id)} className="w-full rounded bg-cyan-400 p-2 text-sm font-bold text-slate-900">Start Auction</button>}
            />
          ))}
        </div>
      </section>

      <section className="mt-6">
        <Leaderboard teams={teams} />
      </section>
    </main>
  );
};

export default AdminDashboard;
