const Player = require("../models/Player");
const Bid = require("../models/Bid");
const User = require("../models/User");
const Auction = require("../models/Auction");

const getPlayers = async (_, res) => {
  const players = await Player.find().sort({ createdAt: -1 });
  res.json(players);
};

const createPlayer = async (req, res) => {
  const player = await Player.create(req.body);
  res.status(201).json(player);
};

const updatePlayer = async (req, res) => {
  const player = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!player) return res.status(404).json({ message: "Player not found" });
  res.json(player);
};

const deletePlayer = async (req, res) => {
  const player = await Player.findByIdAndDelete(req.params.id);
  if (!player) return res.status(404).json({ message: "Player not found" });
  res.json({ message: "Player deleted" });
};

const resetAuction = async (_, res) => {
  await Player.updateMany({}, { sold: false, soldPrice: 0, soldTo: null });
  await User.updateMany({}, { budget: 1000000000, teamPlayers: [] });
  await Bid.deleteMany({});

  const auction = await Auction.findOne();
  if (auction) {
    auction.currentPlayer = null;
    auction.currentBid = 0;
    auction.highestBidder = null;
    auction.status = "idle";
    auction.timerEndsAt = null;
    await auction.save();
  }

  res.json({ message: "Auction reset complete" });
};

const getDashboard = async (_, res) => {
  const users = await User.find({ role: "user" }).select("name budget teamPlayers").populate("teamPlayers", "name soldPrice role");
  const bids = await Bid.find().sort({ createdAt: -1 }).limit(50).populate("userId", "name").populate("playerId", "name");
  res.json({ users, bids });
};

module.exports = {
  getPlayers,
  createPlayer,
  updatePlayer,
  deletePlayer,
  resetAuction,
  getDashboard,
};
