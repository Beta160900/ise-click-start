"use client";

import { motion } from "framer-motion";

const V1_POINTS = [
  "No electronics or programming needed",
  "Extremely low material cost",
  "Fast to build — under 2 hours",
  "Fully repairable with basic tools",
  "Teaches core lever & rope mechanics",
  "No power source required",
];

const V2_POINTS = [
  "Fully automated water dispensing",
  "Programmable Arduino firmware",
  "Precise servo-controlled actuation",
  "Demonstrates IoT & automation concepts",
  "Expandable with sensors & displays",
  "Complete electro-mechanical chain",
];

function CheckIcon({ color }: { color: string }) {
  return (
    <span className={`mt-0.5 w-4 h-4 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
      <svg viewBox="0 0 10 10" className="w-2.5 h-2.5" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="M2 5l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export default function VersionComparisonSection() {
  return (
    <section id="comparison" className="py-28 px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-xs font-medium tracking-widest uppercase mb-5">
            Version Comparison
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Which version is right for you?
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Both versions share the same bamboo structure and core concept. Choose based on your goal — learning pure mechanics or building a fully automated system.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* V1 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-amber-500/25 bg-gradient-to-b from-amber-500/10 to-transparent p-8 flex flex-col"
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-400/10 text-amber-400 border border-amber-400/20 mb-3">
                  V1
                </span>
                <h3 className="text-xl font-bold text-white">Pure Mechanical</h3>
                <p className="text-slate-500 text-sm mt-1">Keyboard → Rope → Lever</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-amber-400">฿150</div>
                <div className="text-xs text-slate-600 mt-1">~$4 USD</div>
              </div>
            </div>

            <ul className="flex flex-col gap-3 flex-1 mb-8">
              {V1_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckIcon color="bg-amber-500/20 border border-amber-500/40 text-amber-400" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="pt-5 border-t border-amber-500/10 text-xs text-slate-600 font-mono">
              Materials: Bamboo · Rope · Keyboard key · Zip ties
            </div>
          </motion.div>

          {/* V2 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl border border-blue-500/30 bg-gradient-to-b from-blue-500/10 to-transparent p-8 flex flex-col"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <span className="px-4 py-1 rounded-full text-xs font-bold font-mono bg-blue-500 text-white shadow-lg shadow-blue-500/30">
                UPGRADED
              </span>
            </div>

            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-400/10 text-blue-400 border border-blue-400/20 mb-3">
                  V2
                </span>
                <h3 className="text-xl font-bold text-white">Electro-Mechanical</h3>
                <p className="text-slate-500 text-sm mt-1">Key → Arduino → Servo → Valve → Water</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-400">฿850</div>
                <div className="text-xs text-slate-600 mt-1">~$24 USD</div>
              </div>
            </div>

            <ul className="flex flex-col gap-3 flex-1 mb-8">
              {V2_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-slate-300">
                  <CheckIcon color="bg-blue-500/20 border border-blue-500/40 text-blue-400" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="pt-5 border-t border-blue-500/10 text-xs text-slate-600 font-mono">
              Materials: Bamboo · Arduino Nano · Servo · Valve · Rope · Reservoir
            </div>
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-xs text-slate-700 font-mono mt-8"
        >
          * Prices are estimated material costs only. Does not include tools or build time.
        </motion.p>
      </div>
    </section>
  );
}
