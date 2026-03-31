const Auction = require("../models/Auction");
const Bid = require("../models/Bid");

const getAuctionState = async (_, res) => {
  const auction = await Auction.findOne()
    .populate("currentPlayer")
    .populate("highestBidder", "name");

  const bids = auction?.currentPlayer
    ? await Bid.find({ playerId: auction.currentPlayer._id }).sort({ createdAt: -1 }).limit(15).populate("userId", "name")
    : [];

  res.json({ auction, bids });
};

module.exports = { getAuctionState };
