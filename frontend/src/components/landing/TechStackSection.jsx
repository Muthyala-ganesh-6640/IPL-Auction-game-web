import { motion } from "framer-motion";
import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiReact,
  SiVite,
} from "react-icons/si";

const stack = [
  { name: "Node.js", Icon: SiNodedotjs, color: "text-[#339933]" },
  { name: "Express.js", Icon: SiExpress, color: "text-slate-200" },
  { name: "MongoDB", Icon: SiMongodb, color: "text-[#47A248]" },
  { name: "Socket.io", Icon: SiSocketdotio, color: "text-slate-100" },
  { name: "React", Icon: SiReact, color: "text-[#61DAFB]" },
  { name: "Vite", Icon: SiVite, color: "text-[#646CFF]" },
];

export default function TechStackSection() {
  return (
    <section className="relative px-4 py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(59,130,246,0.08),transparent)]" />
      <div className="relative mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-2xl font-bold text-white md:text-3xl">
          Tech <span className="text-cyan-400">Stack</span>
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {stack.map(({ name, Icon, color }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-cyan-400/20 bg-slate-900/50 p-6 shadow-[0_0_32px_-12px_rgba(34,211,238,0.2)] backdrop-blur-xl"
            >
              <Icon className={`h-10 w-10 ${color}`} />
              <span className="text-center text-xs font-semibold text-slate-200">{name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
