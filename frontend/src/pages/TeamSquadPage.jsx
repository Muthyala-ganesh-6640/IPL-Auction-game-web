import { useEffect } from "react";
import { useAuctionStore } from "../store/auctionStore";
import PlayerCard from "../components/PlayerCard";

const TeamSquadPage = () => {
  const { user, fetchMe } = useAuctionStore();

  useEffect(() => {
    fetchMe();
  }, [fetchMe]);

  return (
    <main className="mx-auto max-w-7xl p-4">
      <h2 className="text-2xl font-bold">Your Team Squad</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {user?.teamPlayers?.map((player) => <PlayerCard key={player._id} player={player} />)}
        {!user?.teamPlayers?.length && <p className="text-slate-400">No players bought yet.</p>}
      </div>
    </main>
  );
};

export default TeamSquadPage;
