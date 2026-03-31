import { useEffect } from "react";
import { useAuctionStore } from "../store/auctionStore";
import Leaderboard from "../components/Leaderboard";

const AuctionResultPage = () => {
  const { fetchAdminDashboard, teams } = useAuctionStore();

  useEffect(() => {
    fetchAdminDashboard();
  }, [fetchAdminDashboard]);

  return (
    <main className="mx-auto max-w-6xl p-4">
      <h2 className="text-2xl font-bold">Auction Results</h2>
      <div className="mt-4">
        <Leaderboard teams={teams} />
      </div>
    </main>
  );
};

export default AuctionResultPage;
