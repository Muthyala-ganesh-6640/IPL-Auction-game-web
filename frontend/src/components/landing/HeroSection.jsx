import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { GiCricket, GiCricketBat } from "react-icons/gi";
import { HiOutlineLightBulb } from "react-icons/hi2";

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden px-4 pt-24 pb-16 md:pt-32">
      {/* Stadium-style layered background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-20%,rgba(59,130,246,0.35),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(15,23,42,0.85)_45%,#020617_100%)]" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-1/3 bg-[radial-gradient(ellipse_100%_100%_at_50%_100%,rgba(34,211,238,0.08),transparent_70%)]" />

      {/* Stadium lights */}
      <motion.div
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[8%] top-[12%] text-cyan-300/60"
      >
        <HiOutlineLightBulb className="h-10 w-10 md:h-14 md:w-14" />
      </motion.div>
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="pointer-events-none absolute right-[10%] top-[10%] text-cyan-300/60"
      >
        <HiOutlineLightBulb className="h-10 w-10 md:h-14 md:w-14" />
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 text-cyan-200/50"
      >
        <HiOutlineLightBulb className="h-8 w-8 md:h-12 md:w-12" />
      </motion.div>

      {/* Cricket graphics */}
      <motion.div
        initial={{ opacity: 0, x: -40, rotate: -15 }}
        animate={{ opacity: 0.35, x: 0, rotate: -12 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="pointer-events-none absolute -left-4 bottom-[18%] text-cyan-400/40 md:left-[6%]"
      >
        <GiCricketBat className="h-32 w-32 md:h-44 md:w-44" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 0.45, x: 0, y: [0, -8, 0] }}
        transition={{ duration: 1.2, delay: 0.5, y: { duration: 3, repeat: Infinity } }}
        className="pointer-events-none absolute -right-2 bottom-[22%] text-sky-400/50 md:right-[8%]"
      >
        <GiCricket className="h-24 w-24 md:h-36 md:w-36" />
      </motion.div>

      {/* Broadcast-style accent line */}
      <div className="pointer-events-none absolute bottom-[30%] left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-950/40 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200/90"
        >
          Live • IPL Style
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-gradient-to-b from-white via-cyan-100 to-cyan-500/80 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Cricket Auction Arena
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-2xl text-base text-slate-300 md:text-lg"
        >
          IPL Style Real-Time Cricket Player Auction Platform
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/auth"
            className="rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-8 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.45)] transition hover:brightness-110"
          >
            Enter Auction
          </Link>
          <a
            href="#preview"
            className="rounded-xl border border-cyan-400/40 bg-slate-900/50 px-8 py-3.5 text-sm font-semibold text-cyan-100 backdrop-blur transition hover:border-cyan-300/60 hover:bg-slate-800/60"
          >
            View Dashboard Preview
          </a>
        </motion.div>
      </div>
    </section>
  );
}
