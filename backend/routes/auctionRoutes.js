const express = require("express");
const { getAuctionState } = require("../controllers/auctionController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/state", auth, getAuctionState);

module.exports = router;
