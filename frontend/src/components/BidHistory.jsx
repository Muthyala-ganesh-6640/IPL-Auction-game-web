import { toCrore } from "../utils/formatters";

const BidHistory = ({ bids = [] }) => {
  return (
    <div className="rounded-xl border border-purple-400/20 bg-slate-900/70 p-4">
      <h3 className="mb-3 text-md font-semibold text-purple-200">Bid History</h3>
      <div className="space-y-2 text-sm max-h-72 overflow-auto">
        {bids.map((bid) => (
          <div key={bid._id} className="flex justify-between rounded bg-slate-800/70 px-2 py-1">
            <span>{bid.userId?.name || "Unknown"}</span>
            <span className="font-semibold text-cyan-200">{toCrore(bid.amount)}</span>
          </div>
        ))}
        {!bids.length && <p className="text-slate-400">No bids yet.</p>}
      </div>
    </div>
  );
};

export default BidHistory;
