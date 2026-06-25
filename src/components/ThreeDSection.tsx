"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const BambooScene = dynamic(() => import("./BambooScene"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-cyan-500/40 border-t-cyan-400 rounded-full animate-spin" />
        <p className="text-slate-500 text-sm font-mono">Loading 3D scene…</p>
      </div>
    </div>
  ),
});

const CONFIG = {
  1: {
    badge: "Interactive 3D · V1",
    title: "3D Mechanism Viewer — V1",
    subtitle: "Pure mechanical assembly. Keyboard key pulls a rope to move the bamboo lever arm.",
    parts: [
      { color: "bg-amber-400", label: "Bamboo Frame", desc: "Structural skeleton" },
      { color: "bg-orange-400", label: "Rope", desc: "Force transmission" },
      { color: "bg-cyan-400", label: "Keyboard Key", desc: "Input trigger" },
      { color: "bg-slate-400", label: "Pivot / Bearing", desc: "Rotation point" },
    ],
    chips: ["OrbitControls", "GLB Model", "Pure Mechanical", "Rope Transmission", "Bamboo Lever"],
  },
  2: {
    badge: "Interactive 3D · V2",
    title: "3D Mechanism Viewer — V2",
    subtitle: "Electro-mechanical assembly. Drag to orbit, scroll to zoom.",
    parts: [
      { color: "bg-amber-400", label: "Bamboo Frame", desc: "Structural skeleton" },
      { color: "bg-blue-400", label: "Arduino Nano", desc: "Microcontroller brain" },
      { color: "bg-violet-400", label: "Servo Motor", desc: "Electro-mechanical actuator" },
      { color: "bg-orange-400", label: "Rope Linkage", desc: "Force transmission" },
      { color: "bg-cyan-400", label: "Water Valve", desc: "Flow controller" },
      { color: "bg-emerald-400", label: "Reservoir", desc: "Water source" },
    ],
    chips: ["OrbitControls", "GLB Model", "Arduino Nano", "Servo Motor", "Water Valve", "Bamboo Structure"],
  },
} as const;

export default function ThreeDSection() {
  const [version, setVersion] = useState<1 | 2>(1);
  const cfg = CONFIG[version];

  return (
    <section id="model-3d" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-medium tracking-widest uppercase mb-5">
            {cfg.badge}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            {cfg.title}
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">{cfg.subtitle}</p>
        </motion.div>

        {/* Version switcher */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setVersion(1)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold font-mono transition-all duration-200 ${
                version === 1
                  ? "bg-amber-500/20 border border-amber-500/40 text-amber-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              V1 — Pure Mechanical
            </button>
            <button
              onClick={() => setVersion(2)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold font-mono transition-all duration-200 ${
                version === 2
                  ? "bg-blue-500/20 border border-blue-500/40 text-blue-400"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              V2 — Electro-Mechanical
            </button>
          </div>
        </div>

        {/* 3D canvas container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden border border-slate-800 bg-[#07080f] shadow-2xl"
          style={{ height: "560px" }}
        >
          {/* Corner decorations */}
          <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-500/30 rounded-tl-lg pointer-events-none z-10" />
          <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-500/30 rounded-tr-lg pointer-events-none z-10" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-500/30 rounded-bl-lg pointer-events-none z-10" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-500/30 rounded-br-lg pointer-events-none z-10" />

          {/* Version badge overlay */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <span className={`px-3 py-1 rounded-full text-xs font-mono border ${
              version === 1
                ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                : "bg-blue-500/10 border-blue-500/30 text-blue-400"
            }`}>
              {version === 1 ? "V1 — Pure Mechanical" : "V2 — Electro-Mechanical"}
            </span>
          </div>

          <BambooScene version={version} />
        </motion.div>

        {/* Part legend */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`parts-${version}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            {cfg.parts.map((p) => (
              <div
                key={p.label}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-900/60 border border-slate-800"
              >
                <span className={`w-3 h-3 rounded-full ${p.color}`} />
                <span className="text-sm font-medium text-slate-300">{p.label}</span>
                <span className="text-xs text-slate-600">— {p.desc}</span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Feature chips */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`chips-${version}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            {cfg.chips.map((f) => (
              <span
                key={f}
                className="px-3 py-1 text-xs rounded-full bg-slate-800/50 border border-slate-700/50 text-slate-500 font-mono"
              >
                {f}
              </span>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
