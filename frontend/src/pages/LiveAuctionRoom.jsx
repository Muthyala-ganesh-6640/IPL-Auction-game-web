import { useEffect, useMemo } from "react";
import { useState } from "react";
import { useAuctionStore } from "../store/auctionStore";
import Timer from "../components/Timer";
import BidHistory from "../components/BidHistory";
import PlayerCard from "../components/PlayerCard";
import { toCrore } from "../utils/formatters";

const LiveAuctionRoom = () => {
  const {
    auction,
    bids,
    timer,
    initSocket,
    getSocket,
    fetchAuction,
    fetchPlayers,
    players,
    user,
  } = useAuctionStore();
  const [customBid, setCustomBid] = useState("");

  useEffect(() => {
    initSocket();
    fetchAuction();
    fetchPlayers();
    getSocket()?.emit("auction:getState");
    const poll = setInterval(() => {
      fetchAuction();
      fetchPlayers();
    }, 5000);
    return () => clearInterval(poll);
  }, [initSocket, fetchAuction, fetchPlayers, getSocket]);

  const quickBid = useMemo(() => {
    const current = auction?.currentBid || auction?.currentPlayer?.basePrice || 0;
    return current + 1000000;
  }, [auction]);

  const placeBid = (amount) => {
    getSocket()?.emit("auction:bid", { amount });
  };

  const canBid = user?.role !== "admin";

  return (
    <main className="mx-auto max-w-7xl p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-cyan-300">Live Auction Room</h2>
        <Timer seconds={timer} />
      </div>

      {!auction?.currentPlayer && <div className="rounded-lg bg-slate-900/80 p-6 text-center">Waiting for admin to start next player...</div>}

      {auction?.currentPlayer && (
        <div className="grid gap-4 md:grid-cols-3">
          <PlayerCard player={auction.currentPlayer} />
          <div className="rounded-xl border border-cyan-400/20 bg-slate-900/80 p-4">
            <h3 className="font-semibold">Current Bid</h3>
            <p className="mt-2 text-3xl font-extrabold text-cyan-300">{toCrore(auction.currentBid)}</p>
            <p className="text-sm text-slate-300">Highest Bidder: {auction.highestBidder?.name || "No bid yet"}</p>
            {canBid ? (
              <div className="mt-6 space-y-2">
                <button onClick={() => placeBid(quickBid)} className="w-full rounded bg-cyan-400 p-2 font-bold text-slate-900">Bid {toCrore(quickBid)}</button>
                <button onClick={() => placeBid(quickBid + 1000000)} className="w-full rounded bg-purple-400 p-2 font-bold text-slate-900">Bid +20L</button>
                <div className="mt-2 rounded border border-slate-700 p-2">
                  <p className="mb-1 text-xs text-slate-300">Custom bid (min increment 10 Lakhs)</p>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={customBid}
                      onChange={(e) => setCustomBid(e.target.value)}
                      className="w-full rounded bg-slate-800 p-2 text-sm"
                      placeholder="Enter amount in INR"
                    />
                    <button
                      onClick={() => customBid && placeBid(Number(customBid))}
                      className="rounded bg-emerald-400 px-3 py-2 text-sm font-bold text-slate-900"
                    >
                      Place
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-6 rounded bg-amber-500/20 p-2 text-sm text-amber-200">
                Admin account cannot place bids. Login as a user/team owner to bid.
              </p>
            )}
          </div>
          <BidHistory bids={bids} />
        </div>
      )}

      <section className="mt-6">
        <h3 className="mb-3 text-lg font-semibold text-cyan-200">Available Players Pool</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {players.filter((p) => !p.sold).slice(0, 12).map((player) => (
            <PlayerCard key={player._id} player={player} />
          ))}
          {!players.filter((p) => !p.sold).length && (
            <p className="text-slate-400">No unsold players available right now.</p>
          )}
        </div>
      </section>
    </main>
  );
};

export default LiveAuctionRoom;
