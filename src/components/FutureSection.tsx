"use client";

import { motion, type Variants } from "framer-motion";

const CARDS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    gradient: "from-violet-500/15 via-violet-600/5 to-transparent",
    border: "border-violet-500/20",
    glow: "shadow-violet-500/5",
    accent: "text-violet-400",
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/20",
    tag: "Phase 3",
    title: "Motorized Actuation System",
    desc: "Upgrade from rope to a motorized linear actuator or rack-and-pinion gear system. This provides precise displacement control, higher force output, and eliminates rope wear over time.",
    features: ["Linear actuator drive", "Encoder position feedback", "Variable speed control", "Bidirectional motion"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    gradient: "from-emerald-500/15 via-emerald-600/5 to-transparent",
    border: "border-emerald-500/20",
    glow: "shadow-emerald-500/5",
    accent: "text-emerald-400",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    tag: "Phase 4",
    title: "Scalable Automation Platform",
    desc: "Scale the system into a modular automation platform with multiple input channels, parallel actuator arrays, and cloud-connected monitoring — suitable for educational robotics and light industrial demos.",
    features: ["Multi-channel inputs", "Parallel arm arrays", "Cloud dashboard", "Modular bamboo kits"],
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
    gradient: "from-rose-500/15 via-rose-600/5 to-transparent",
    border: "border-rose-500/20",
    glow: "shadow-rose-500/5",
    accent: "text-rose-400",
    badge: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    tag: "Phase 5",
    title: "AI Vision Trigger",
    desc: "Integrate a camera and on-device AI model to detect hand gestures or objects in real time. The mechanism triggers automatically when a target is recognized — removing the need for any physical key press entirely.",
    features: ["Real-time object detection", "Gesture recognition", "Edge AI inference", "Zero-touch actuation"],
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function FutureSection() {
  return (
    <section id="future" className="py-28 px-6 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-violet-600/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium tracking-widest uppercase mb-5">
            Roadmap
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Future Development
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            KineMech is a foundation. Here&apos;s where the innovation goes next.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {CARDS.map((card) => (
            <motion.div
              key={card.title}
              variants={item}
              className={`relative rounded-2xl border ${card.border} bg-gradient-to-b ${card.gradient} p-8 group hover:scale-[1.02] transition-transform duration-300`}
            >
              {/* Top glow line */}
              <div className={`absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent ${card.accent.replace("text-", "via-")} to-transparent opacity-40`} />

              <div className={`inline-flex mb-5 ${card.accent}`}>{card.icon}</div>

              <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${card.badge} mb-4`}>
                {card.tag}
              </span>

              <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{card.desc}</p>

              <ul className="space-y-2">
                {card.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-xs text-slate-500">
                    <span className={`w-1.5 h-1.5 rounded-full ${card.accent.replace("text-", "bg-")} flex-shrink-0`} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline hint */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 text-sm">Current:</span>
            <span className="text-white text-sm font-semibold">Phase 2 — Electro-mechanical (V2)</span>
            <span className="text-slate-700">→</span>
            <span className="text-slate-500 text-sm">Next:</span>
            <span className="text-violet-400 text-sm font-semibold">Phase 3 — Motorized actuation</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
