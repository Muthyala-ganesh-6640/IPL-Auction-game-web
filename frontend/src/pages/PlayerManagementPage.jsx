import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuctionStore } from "../store/auctionStore";

const PlayerManagementPage = () => {
  const { players, fetchPlayers } = useAuctionStore();
  const [form, setForm] = useState({ name: "", country: "", role: "Batsman", basePrice: 20000000, image: "" });

  useEffect(() => {
    fetchPlayers();
  }, [fetchPlayers]);

  const create = async (e) => {
    e.preventDefault();
    await api.post("/admin/players", {
      ...form,
      basePrice: Number(form.basePrice),
      stats: { matches: 0, runs: 0, wickets: 0, strikeRate: 0 },
    });
    setForm({ name: "", country: "", role: "Batsman", basePrice: 20000000, image: "" });
    fetchPlayers();
  };

  const remove = async (id) => {
    await api.delete(`/admin/players/${id}`);
    fetchPlayers();
  };

  return (
    <main className="mx-auto max-w-7xl p-4">
      <h2 className="text-2xl font-bold text-cyan-300">Player Management</h2>

      <form onSubmit={create} className="mt-4 grid gap-2 rounded-xl bg-slate-900/70 p-4 md:grid-cols-5">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" className="rounded bg-slate-800 p-2" required />
        <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="Country" className="rounded bg-slate-800 p-2" required />
        <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} className="rounded bg-slate-800 p-2">
          <option>Batsman</option><option>Bowler</option><option>All-rounder</option><option>Wicketkeeper</option>
        </select>
        <input type="number" value={form.basePrice} onChange={(e) => setForm({ ...form, basePrice: e.target.value })} className="rounded bg-slate-800 p-2" />
        <button className="rounded bg-cyan-400 p-2 font-bold text-slate-900">Create Player</button>
      </form>

      <div className="mt-4 overflow-hidden rounded-xl border border-slate-700">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-800 text-left">
            <tr><th className="p-2">Name</th><th>Country</th><th>Role</th><th>Base Price</th><th>Status</th><th className="p-2">Action</th></tr>
          </thead>
          <tbody>
            {players.map((p) => (
              <tr key={p._id} className="border-t border-slate-800">
                <td className="p-2">{p.name}</td><td>{p.country}</td><td>{p.role}</td><td>{p.basePrice}</td><td>{p.sold ? "Sold" : "Unsold"}</td>
                <td className="p-2">
                  <button onClick={() => remove(p._id)} className="rounded bg-rose-400 px-2 py-1 text-xs font-semibold text-slate-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
};

export default PlayerManagementPage;
