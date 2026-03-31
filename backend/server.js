const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const { Server } = require("socket.io");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const auctionRoutes = require("./routes/auctionRoutes");
const socketAuth = require("./socket/socketAuth");
const { registerAuctionSocket } = require("./socket/auctionSocket");

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

// Comma-separated CLIENT_URL values (e.g. prod + Vercel preview)
const corsOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((s) => s.trim()).filter(Boolean)
  : true;

app.use(cors({ origin: corsOrigins, credentials: true }));
app.use(express.json());

app.get("/api/health", (_, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/auction", auctionRoutes);

const io = new Server(server, {
  cors: { origin: corsOrigins, credentials: true },
});

io.use(socketAuth);
io.on("connection", (socket) => {
  registerAuctionSocket(io, socket);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
