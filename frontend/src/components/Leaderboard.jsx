import { toCrore } from "../utils/formatters";

const Leaderboard = ({ teams = [] }) => {
  return (
    <div className="rounded-xl border border-cyan-400/20 bg-slate-900/70 p-4">
      <h3 className="mb-3 text-md font-semibold">Team Leaderboard</h3>
      <div className="space-y-2">
        {teams.map((team) => (
          <div key={team._id} className="flex items-center justify-between rounded bg-slate-800/70 px-3 py-2 text-sm">
            <span className="font-semibold">{team.name}</span>
            <span>Players: {team.teamPlayers?.length || 0}</span>
            <span>Budget: {toCrore(team.budget || 0)}</span>
          </div>
        ))}
        {!teams.length && <p className="text-slate-400 text-sm">No teams yet.</p>}
      </div>
    </div>
  );
};

export default Leaderboard;
