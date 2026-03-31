const mongoose = require("mongoose");

const auctionSchema = new mongoose.Schema(
  {
    currentPlayer: { type: mongoose.Schema.Types.ObjectId, ref: "Player", default: null },
    currentBid: { type: Number, default: 0 },
    highestBidder: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    status: { type: String, enum: ["idle", "running", "paused", "completed"], default: "idle" },
    timerEndsAt: { type: Date, default: null },
    minIncrement: { type: Number, default: 1000000 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Auction", auctionSchema);
