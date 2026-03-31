const Auction = require("../models/Auction");
const Player = require("../models/Player");
const User = require("../models/User");
const Bid = require("../models/Bid");

const TIMER_SECONDS = 20;
const TEAM_LIMIT = 15;
const START_BUDGET = 1000000000;

let countdown = null;

const emitState = async (io) => {
  const auction = await Auction.findOne().populate("currentPlayer").populate("highestBidder", "name");

  const bids = auction?.currentPlayer
    ? await Bid.find({ playerId: auction.currentPlayer._id }).sort({ createdAt: -1 }).limit(20).populate("userId", "name")
    : [];

  io.emit("auction:state", { auction, bids });
};

const startTimer = async (io) => {
  if (countdown) clearInterval(countdown);

  countdown = setInterval(async () => {
    const auction = await Auction.findOne();
    if (!auction || !auction.timerEndsAt || auction.status !== "running") return;

    const remaining = Math.max(0, Math.ceil((new Date(auction.timerEndsAt).getTime() - Date.now()) / 1000));
    io.emit("auction:timer", { remaining });

    if (remaining <= 0) {
      clearInterval(countdown);
      countdown = null;
      await closeCurrentPlayer(io);
    }
  }, 1000);
};

const closeCurrentPlayer = async (io) => {
  const auction = await Auction.findOne();
  if (!auction?.currentPlayer) return;

  const player = await Player.findById(auction.currentPlayer);

  if (auction.highestBidder) {
    const winner = await User.findById(auction.highestBidder);
    const hasSlot = winner.teamPlayers.length < TEAM_LIMIT;
    const canPay = winner.budget >= auction.currentBid;

    if (hasSlot && canPay) {
      winner.budget -= auction.currentBid;
      winner.teamPlayers.push(player._id);
      await winner.save();

      player.sold = true;
      player.soldPrice = auction.currentBid;
      player.soldTo = winner._id;
      await player.save();

      io.emit("auction:playerSold", {
        playerId: player._id,
        playerName: player.name,
        soldPrice: auction.currentBid,
        winner: { id: winner._id, name: winner.name },
      });

      io.emit("auction:budgetUpdate", { userId: winner._id, budget: winner.budget });
    }
  }

  auction.currentPlayer = null;
  auction.currentBid = 0;
  auction.highestBidder = null;
  auction.status = "idle";
  auction.timerEndsAt = null;
  await auction.save();

  await emitState(io);
};

const ensureAuctionDoc = async () => {
  let auction = await Auction.findOne();
  if (!auction) auction = await Auction.create({});
  return auction;
};

const registerAuctionSocket = (io, socket) => {
  socket.on("auction:start", async ({ playerId }) => {
    if (socket.user.role !== "admin") return;

    const player = await Player.findById(playerId);
    if (!player || player.sold) {
      socket.emit("auction:error", { message: "Invalid player" });
      return;
    }

    const auction = await ensureAuctionDoc();
    auction.currentPlayer = player._id;
    auction.currentBid = player.basePrice;
    auction.highestBidder = null;
    auction.status = "running";
    auction.timerEndsAt = new Date(Date.now() + TIMER_SECONDS * 1000);
    await auction.save();

    await emitState(io);
    await startTimer(io);
  });

  socket.on("auction:pause", async () => {
    if (socket.user.role !== "admin") return;

    const auction = await ensureAuctionDoc();
    auction.status = "paused";
    await auction.save();
    if (countdown) {
      clearInterval(countdown);
      countdown = null;
    }

    await emitState(io);
  });

  socket.on("auction:resume", async () => {
    if (socket.user.role !== "admin") return;

    const auction = await ensureAuctionDoc();
    if (!auction.currentPlayer) return;

    auction.status = "running";
    auction.timerEndsAt = new Date(Date.now() + TIMER_SECONDS * 1000);
    await auction.save();

    await emitState(io);
    await startTimer(io);
  });

  socket.on("auction:close", async () => {
    if (socket.user.role !== "admin") return;
    await closeCurrentPlayer(io);
  });

  socket.on("auction:bid", async ({ amount }) => {
    const auction = await Auction.findOne().populate("currentPlayer");
    if (!auction || !auction.currentPlayer || auction.status !== "running") return;

    const user = await User.findById(socket.user.id);
    if (!user) return;

    if (user.teamPlayers.length >= TEAM_LIMIT) {
      socket.emit("auction:error", { message: "Team size limit reached" });
      return;
    }

    const minAllowed = auction.currentBid + auction.minIncrement;
    if (amount < minAllowed) {
      socket.emit("auction:error", { message: `Minimum bid is ${minAllowed}` });
      return;
    }

    if (amount > user.budget) {
      socket.emit("auction:error", { message: "Insufficient budget" });
      return;
    }

    auction.currentBid = amount;
    auction.highestBidder = user._id;
    auction.timerEndsAt = new Date(Date.now() + TIMER_SECONDS * 1000);
    await auction.save();

    await Bid.create({
      playerId: auction.currentPlayer._id,
      userId: user._id,
      amount,
    });

    io.emit("auction:newBid", {
      amount,
      bidder: { id: user._id, name: user.name },
      playerId: auction.currentPlayer._id,
    });

    await emitState(io);
    await startTimer(io);
  });

  socket.on("auction:getState", async () => {
    await emitState(io);
  });
};

module.exports = { registerAuctionSocket, START_BUDGET, TEAM_LIMIT };
