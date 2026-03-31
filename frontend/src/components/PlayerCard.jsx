import { toCrore } from "../utils/formatters";

const PlayerCard = ({ player, action }) => {
  return (
    <div className="neon-border rounded-xl border border-cyan-400/20 bg-slate-900/80 p-4">
      <img
        src={player.image || "https://placehold.co/600x400/0f172a/67e8f9?text=Player"}
        alt={player.name}
        className="mb-3 h-40 w-full rounded-lg object-cover"
      />
      <h3 className="text-lg font-semibold">{player.name}</h3>
      <p className="text-sm text-cyan-200">{player.country} | {player.role}</p>
      <p className="mt-2 text-sm">Base: <span className="font-bold">{toCrore(player.basePrice)}</span></p>
      <p className="text-xs text-slate-400">M: {player.stats?.matches} R: {player.stats?.runs} W: {player.stats?.wickets}</p>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
};

export default PlayerCard;
