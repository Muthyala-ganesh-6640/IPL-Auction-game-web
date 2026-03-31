const express = require("express");
const {
  getPlayers,
  createPlayer,
  updatePlayer,
  deletePlayer,
  resetAuction,
  getDashboard,
} = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const roleGuard = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/players", auth, getPlayers);
router.post("/players", auth, roleGuard(["admin"]), createPlayer);
router.put("/players/:id", auth, roleGuard(["admin"]), updatePlayer);
router.delete("/players/:id", auth, roleGuard(["admin"]), deletePlayer);
router.post("/reset", auth, roleGuard(["admin"]), resetAuction);
router.get("/dashboard", auth, roleGuard(["admin"]), getDashboard);

module.exports = router;
