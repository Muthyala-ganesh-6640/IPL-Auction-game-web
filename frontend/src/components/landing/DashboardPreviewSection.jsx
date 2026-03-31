import { FaUsers, FaChartLine, FaPlay, FaSearch, FaEdit, FaTrash } from "react-icons/fa";
import { HiOutlineCurrencyRupee } from "react-icons/hi2";
import GlassCard from "./GlassCard";

function AdminDashboardCard() {
  return (
    <GlassCard delay={0.05} className="flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-3">
        <span className="text-sm font-bold text-cyan-200">Admin Dashboard</span>
        <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">LIVE</span>
      </div>
      <div className="flex gap-3">
        <div className="flex w-14 flex-col gap-2 rounded-lg border border-white/10 bg-slate-950/60 p-2">
          {["Home", "Players", "Auction", "Teams"].map((item) => (
            <div key={item} className="h-2 rounded bg-cyan-500/20" title={item} />
          ))}
        </div>
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-center justify-between rounded-lg border border-cyan-400/20 bg-blue-950/40 px-3 py-2">
            <span className="text-xs text-slate-400">Budget</span>
            <span className="flex items-center gap-1 text-sm font-bold text-cyan-300">
              <HiOutlineCurrencyRupee /> 100 Cr
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-slate-950/70 p-2">
              <FaUsers className="mx-auto mb-1 h-4 w-4 text-cyan-400" />
              <div className="text-lg font-bold text-white">8</div>
              <div className="text-[9px] uppercase text-slate-500">Teams</div>
            </div>
            <div className="rounded-lg bg-slate-950/70 p-2">
              <FaChartLine className="mx-auto mb-1 h-4 w-4 text-emerald-400" />
              <div className="text-lg font-bold text-white">42</div>
              <div className="text-[9px] uppercase text-slate-500">Sold</div>
            </div>
            <div className="rounded-lg bg-slate-950/70 p-2">
              <FaPlay className="mx-auto mb-1 h-4 w-4 text-amber-400" />
              <div className="text-xs font-bold text-amber-300">ON</div>
              <div className="text-[9px] uppercase text-slate-500">Status</div>
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>Pool progress</span>
              <span>68%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

function LiveAuctionCard() {
  return (
    <GlassCard delay={0.1} className="flex flex-col gap-3">
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-2">
        <span className="text-sm font-bold text-cyan-200">Live Auction</span>
        <span className="text-[10px] text-slate-500">Round 3</span>
      </div>
      <div className="flex gap-3 rounded-xl border border-cyan-400/15 bg-gradient-to-br from-slate-900/80 to-blue-950/40 p-3">
        <img
          src="https://placehold.co/80x100/0c4a6e/67e8f9?text=VK"
          alt=""
          className="h-24 w-20 rounded-lg object-cover ring-2 ring-cyan-400/40"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-white">V. Kohli</p>
          <p className="text-[10px] text-slate-400">Base ₹2 Cr</p>
          <p className="mt-1 text-xs">
            <span className="text-slate-500">Current </span>
            <span className="font-bold text-cyan-300">₹8.4 Cr</span>
          </p>
          <div className="mt-2 flex gap-2">
            <button type="button" className="flex-1 rounded-lg bg-cyan-400 py-1.5 text-xs font-bold text-slate-900">
              Bid
            </button>
            <button type="button" className="flex-1 rounded-lg border border-slate-600 py-1.5 text-xs font-semibold text-slate-300">
              Pass
            </button>
          </div>
        </div>
      </div>
      <div className="rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-center">
        <p className="text-[10px] uppercase tracking-wider text-amber-200/80">Current bidder</p>
        <p className="text-sm font-bold text-amber-100">Royal Challengers</p>
      </div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-500">Remaining budget</span>
        <span className="font-bold text-emerald-300">₹42.1 Cr</span>
      </div>
    </GlassCard>
  );
}

function PlayerManagementCard() {
  const rows = [
    { name: "R. Sharma", country: "IND", role: "BAT", price: "₹1.5 Cr", status: "Unsold" },
    { name: "J. Bumrah", country: "IND", role: "BWL", price: "₹2 Cr", status: "Sold" },
    { name: "G. Maxwell", country: "AUS", role: "AR", price: "₹1.8 Cr", status: "Unsold" },
  ];
  return (
    <GlassCard delay={0.15} className="flex flex-col gap-3">
      <div className="flex items-center justify-between border-b border-cyan-500/15 pb-2">
        <span className="text-sm font-bold text-cyan-200">Player Management</span>
      </div>
      <div className="relative">
        <FaSearch className="absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-500" />
        <input
          readOnly
          placeholder="Search players..."
          className="w-full rounded-lg border border-white/10 bg-slate-950/60 py-2 pl-8 pr-3 text-xs text-slate-300"
        />
      </div>
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full text-left text-[10px]">
          <thead>
            <tr className="border-b border-white/10 bg-slate-950/80 text-slate-400">
              <th className="p-2 font-medium">Name</th>
              <th className="p-2 font-medium">Country</th>
              <th className="p-2 font-medium">Role</th>
              <th className="p-2 font-medium">Base</th>
              <th className="p-2 font-medium">Status</th>
              <th className="p-2" />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-2 font-medium text-slate-200">{r.name}</td>
                <td className="p-2 text-slate-400">{r.country}</td>
                <td className="p-2 text-cyan-300/90">{r.role}</td>
                <td className="p-2 text-slate-300">{r.price}</td>
                <td className="p-2">
                  <span
                    className={
                      r.status === "Sold" ? "text-emerald-400" : "text-amber-300"
                    }
                  >
                    {r.status}
                  </span>
                </td>
                <td className="p-2">
                  <div className="flex gap-1.5 text-slate-500">
                    <FaEdit className="h-3 w-3 cursor-pointer hover:text-cyan-400" />
                    <FaTrash className="h-3 w-3 cursor-pointer hover:text-rose-400" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}

function LeaderboardCard() {
  const teams = [
    { rank: 1, name: "Super Kings", points: 18, w: 9, l: 2, color: "from-amber-400 to-yellow-500" },
    { rank: 2, name: "Knight Riders", points: 16, w: 8, l: 4, color: "from-purple-400 to-violet-600" },
    { rank: 3, name: "Sunrisers", points: 14, w: 7, l: 5, color: "from-orange-400 to-rose-500" },
    { rank: 4, name: "Royals", points: 12, w: 6, l: 6, color: "from-pink-400 to-fuchsia-600" },
  ];
  return (
    <GlassCard delay={0.2} className="flex flex-col gap-3">
      <div className="border-b border-cyan-500/15 pb-2">
        <span className="text-sm font-bold text-cyan-200">Team Leaderboard</span>
      </div>
      <div className="overflow-hidden rounded-lg border border-white/10">
        <table className="w-full text-left text-[10px]">
          <thead>
            <tr className="border-b border-white/10 bg-slate-950/80 text-slate-400">
              <th className="p-2 font-medium">#</th>
              <th className="p-2 font-medium">Team</th>
              <th className="p-2 font-medium">Pts</th>
              <th className="p-2 font-medium">W</th>
              <th className="p-2 font-medium">L</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((t) => (
              <tr key={t.name} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-2">
                  <span
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br ${t.color} text-[10px] font-black text-slate-900 shadow-lg`}
                  >
                    {t.rank}
                  </span>
                </td>
                <td className="p-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-800 text-[9px] font-bold text-cyan-300">
                      {t.name.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="font-medium text-slate-200">{t.name}</span>
                  </div>
                </td>
                <td className="p-2 font-bold text-cyan-200">{t.points}</td>
                <td className="p-2 text-emerald-400">{t.w}</td>
                <td className="p-2 text-rose-400/90">{t.l}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
}

export default function DashboardPreviewSection() {
  return (
    <section id="preview" className="relative scroll-mt-20 px-4 py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(37,99,235,0.12),transparent)]" />
      <div className="relative mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-2xl font-bold text-white md:text-3xl">
          Dashboard <span className="text-cyan-400">Preview</span>
        </h2>
        <p className="mx-auto mb-12 max-w-2xl text-center text-sm text-slate-400">
          Sports analytics–style panels: admin control, live bidding, roster management, and standings — all in one arena.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <AdminDashboardCard />
          <LiveAuctionCard />
          <PlayerManagementCard />
          <LeaderboardCard />
        </div>
      </div>
    </section>
  );
}
