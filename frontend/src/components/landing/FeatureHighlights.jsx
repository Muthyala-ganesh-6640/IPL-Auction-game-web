import { motion } from "framer-motion";
import { FaBolt, FaUserShield, FaWallet, FaTable, FaTrophy, FaUsers } from "react-icons/fa";

const features = [
  { icon: FaBolt, text: "Real-time Player Bidding System" },
  { icon: FaUserShield, text: "Admin Auction Controls" },
  { icon: FaWallet, text: "Team Budget Management (100 Cr)" },
  { icon: FaTable, text: "Player Management Dashboard" },
  { icon: FaTrophy, text: "Live Leaderboard & Auction Results" },
  { icon: FaUsers, text: "Multi-user Team Owners" },
];

export default function FeatureHighlights() {
  return (
    <section className="relative px-4 py-20">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(15,23,42,0.6),transparent)]" />
      <div className="relative mx-auto max-w-3xl">
        <h2 className="mb-10 text-center text-2xl font-bold text-white md:text-3xl">
          Feature <span className="text-cyan-400">Highlights</span>
        </h2>
        <ul className="space-y-4">
          {features.map(({ icon: Icon, text }, i) => (
            <motion.li
              key={text}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center gap-4 rounded-xl border border-cyan-500/15 bg-slate-900/50 px-4 py-3 backdrop-blur-md transition hover:border-cyan-400/35 hover:shadow-[0_0_24px_-8px_rgba(34,211,238,0.35)]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/25 to-blue-600/20 text-cyan-300 shadow-inner">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-medium text-slate-100">{text}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
