import { create } from "zustand";
import { io } from "socket.io-client";
import api from "../services/api";

let socketInstance;
let socketToken = "";

export const useAuctionStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem("token") || "",
  players: [],
  auction: null,
  bids: [],
  timer: 0,
  teams: [],
  notifications: [],

  initSocket: () => {
    const token = get().token;
    if (!token) return;
    if (socketInstance && socketToken === token) return;

    if (socketInstance && socketToken !== token) {
      socketInstance.disconnect();
      socketInstance = null;
    }

    socketInstance = io(import.meta.env.VITE_SOCKET_URL, {
      auth: { token },
    });
    socketToken = token;

    socketInstance.on("auction:state", ({ auction, bids }) => {
      set({ auction, bids });
    });
    socketInstance.on("connect", () => {
      socketInstance.emit("auction:getState");
    });

    socketInstance.on("auction:timer", ({ remaining }) => set({ timer: remaining }));
    socketInstance.on("auction:newBid", () => new Audio("https://actions.google.com/sounds/v1/cartoon/pop.ogg").play().catch(() => {}));
    socketInstance.on("auction:playerSold", (payload) => {
      set((state) => ({
        notifications: [
          `${payload.playerName} sold to ${payload.winner.name} for ${payload.soldPrice}`,
          ...state.notifications,
        ].slice(0, 8),
      }));
    });
    socketInstance.on("auction:error", ({ message }) => {
      set((state) => ({ notifications: [message, ...state.notifications].slice(0, 8) }));
    });
  },

  getSocket: () => socketInstance,

  fetchMe: async () => {
    const { data } = await api.get("/auth/me");
    set({ user: data });
  },

  fetchPlayers: async () => {
    const { data } = await api.get("/admin/players");
    set({ players: data });
  },

  fetchAuction: async () => {
    const { data } = await api.get("/auction/state");
    set({ auction: data.auction, bids: data.bids });
  },

  fetchAdminDashboard: async () => {
    const { data } = await api.get("/admin/dashboard");
    set({ teams: data.users });
  },

  login: async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    if (socketInstance) {
      socketInstance.disconnect();
      socketInstance = null;
      socketToken = "";
    }
    localStorage.setItem("token", data.token);
    set({ token: data.token, user: data.user });
  },

  register: async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    if (socketInstance) {
      socketInstance.disconnect();
      socketInstance = null;
      socketToken = "";
    }
    localStorage.setItem("token", data.token);
    set({ token: data.token, user: data.user });
  },

  logout: () => {
    localStorage.removeItem("token");
    socketInstance?.disconnect();
    socketInstance = null;
    socketToken = "";
    set({ user: null, token: "", auction: null, bids: [], timer: 0, teams: [] });
  },
}));
