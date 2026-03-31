import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", delay = 0, hover = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`
        rounded-2xl border border-cyan-400/20 bg-slate-900/40 p-5 shadow-[0_0_40px_-12px_rgba(34,211,238,0.25)]
        backdrop-blur-xl
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
