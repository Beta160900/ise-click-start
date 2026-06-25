"use client";

import { useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";

const CARDS_V1 = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5h2M3 12h2M3 19h2M7 3v18M17 3v18M21 5h-2M21 12h-2M21 19h-2" />
      </svg>
    ),
    color: "from-amber-400/20 to-amber-600/10",
    border: "border-amber-500/25",
    accent: "text-amber-400",
    badge: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    label: "Structure",
    title: "Bamboo Frame",
    desc: "Bamboo sticks form the rigid structural skeleton. Their natural hollow geometry provides high strength-to-weight ratio, making them ideal as load-bearing columns and lever arms in the mechanism.",
    detail: "Natural composite · High tensile strength · Renewable material",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    color: "from-orange-400/20 to-red-600/10",
    border: "border-orange-500/25",
    accent: "text-orange-400",
    badge: "bg-orange-400/10 text-orange-400 border-orange-400/20",
    label: "Transmission",
    title: "Rope System",
    desc: "Rope acts as the force transmission medium between input and output. It carries tensile forces along its length, routing mechanical energy from the keyboard trigger to the bamboo lever arm with minimal loss.",
    detail: "Tensile force carrier · Flexible routing · Low friction",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <rect x="2" y="6" width="20" height="13" rx="2" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M10 14h.01M14 14h2" />
      </svg>
    ),
    color: "from-cyan-400/20 to-blue-600/10",
    border: "border-cyan-500/25",
    accent: "text-cyan-400",
    badge: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20",
    label: "Input Trigger",
    title: "Keyboard Key",
    desc: "A standard keyboard key serves as the physical input device. When depressed, it acts as a mechanical trigger — converting the user's digital intent into a measurable physical displacement that drives the rope.",
    detail: "Physical trigger · 4mm travel · Direct actuation",
  },
];

const CARDS_V2 = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M3 5h2M3 12h2M3 19h2M7 3v18M17 3v18M21 5h-2M21 12h-2M21 19h-2" />
      </svg>
    ),
    color: "from-amber-400/20 to-amber-600/10",
    border: "border-amber-500/25",
    accent: "text-amber-400",
    badge: "bg-amber-400/10 text-amber-400 border-amber-400/20",
    label: "Structure",
    title: "Bamboo Frame",
    desc: "Unchanged from V1 — bamboo remains the structural backbone. Its light rigid geometry supports the servo, rope routing, and valve mounting points without adding unnecessary weight.",
    detail: "Natural composite · High tensile strength · Renewable material",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <rect x="2" y="6" width="20" height="13" rx="2" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h.01M10 14h.01M14 14h2" />
      </svg>
    ),
    color: "from-cyan-400/20 to-blue-600/10",
    border: "border-cyan-500/25",
    accent: "text-cyan-400",
    badge: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20",
    label: "Input Trigger",
    title: "Keyboard Key",
    desc: "The same physical keyboard key is used as input, but in V2 it sends a digital signal rather than directly pulling a rope. It is connected to the Arduino Nano via a signal wire.",
    detail: "Digital signal · HID interface · 4mm travel",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
      </svg>
    ),
    color: "from-blue-400/20 to-blue-700/10",
    border: "border-blue-500/25",
    accent: "text-blue-400",
    badge: "bg-blue-400/10 text-blue-400 border-blue-400/20",
    label: "Controller",
    title: "Arduino Nano",
    desc: "The Arduino Nano reads the keypress signal and executes firmware logic to determine when and how to drive the servo. It is the decision-making brain between digital input and physical actuation.",
    detail: "ATmega328P · PWM output · 5V logic · USB programmable",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <circle cx="12" cy="12" r="3" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 2v3m0 14v3M4.22 4.22l2.12 2.12m11.32 11.32 2.12 2.12M2 12h3m14 0h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
    color: "from-violet-400/20 to-violet-700/10",
    border: "border-violet-500/25",
    accent: "text-violet-400",
    badge: "bg-violet-400/10 text-violet-400 border-violet-400/20",
    label: "Actuator",
    title: "Servo Motor",
    desc: "A servo motor receives a PWM signal from the Arduino and rotates its arm by a precise angle. This rotational motion is the electro-mechanical conversion point — turning electrical commands into physical movement.",
    detail: "PWM controlled · Precise angle · 5V · Torque output",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    color: "from-orange-400/20 to-red-600/10",
    border: "border-orange-500/25",
    accent: "text-orange-400",
    badge: "bg-orange-400/10 text-orange-400 border-orange-400/20",
    label: "Transmission",
    title: "Rope Linkage",
    desc: "A rope connects the servo arm to the water valve handle. When the servo rotates, it pulls the rope, transmitting the mechanical force to the valve — bridging the actuator and the fluid control element.",
    detail: "Tensile linkage · Flexible routing · Servo-to-valve",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
          d="M12 8v4m0 4h.01" />
      </svg>
    ),
    color: "from-emerald-400/20 to-teal-700/10",
    border: "border-emerald-500/25",
    accent: "text-emerald-400",
    badge: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
    label: "Flow Control",
    title: "Valve & Reservoir",
    desc: "A gravity-fed water reservoir sits atop the bamboo frame. The valve at its base is pulled open by the rope, releasing water into a container below. One keystroke delivers a complete fluid dispensing cycle.",
    detail: "Gravity-fed · Valve-controlled · Full dispensing cycle",
  },
];

const CALLOUT = {
  1: {
    emoji: "⌨️ → 🪢 → 🎋",
    title: "Digital Input → Physical Motion",
    desc: "The core concept converts a keyboard press — a purely digital action — into a real-world mechanical response. This demonstrates the fundamental principle of human-machine physical interfacing using the simplest possible materials.",
  },
  2: {
    emoji: "⌨️ → 🟦 → ⚙️ → 🪢 → 🚰 → 💧",
    title: "Digital Input → Electro-Mechanical → Water Flow",
    desc: "Version 2 extends the concept with electronics. A keypress triggers an Arduino Nano, which drives a servo motor to pull a rope and open a valve — turning a single button press into a complete automated fluid dispensing cycle.",
  },
} as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AboutSection() {
  const [version, setVersion] = useState<1 | 2>(1);
  const cards = version === 1 ? CARDS_V1 : CARDS_V2;
  const callout = CALLOUT[version];

  return (
    <section id="about" className="py-28 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-400 text-xs font-medium tracking-widest uppercase mb-5">
            The Innovation
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            About the Design
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            KineMech bridges digital interaction and physical mechanics. Each version evolves the concept — from pure mechanics to a fully automated electro-mechanical system.
          </p>
        </motion.div>

        {/* Version tabs */}
        <div className="flex justify-center mb-14">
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

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={version}
            variants={container}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
            className={`grid grid-cols-1 gap-6 ${
              version === 1 ? "md:grid-cols-3" : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {cards.map((card) => (
              <motion.div
                key={card.title}
                variants={item}
                className={`relative rounded-2xl border ${card.border} bg-gradient-to-b ${card.color} p-8 group hover:scale-[1.02] transition-transform duration-300 backdrop-blur-sm`}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-b from-white/[0.03] to-transparent" />
                <div className={`inline-flex mb-5 ${card.accent}`}>{card.icon}</div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${card.badge} mb-4`}>
                  {card.label}
                </span>
                <h3 className="text-xl font-bold text-white mb-3">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{card.desc}</p>
                <div className="pt-5 border-t border-white/5 text-xs text-slate-600">{card.detail}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Concept callout */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`callout-${version}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-16 rounded-2xl border border-slate-800 bg-slate-900/40 p-8 md:p-12 text-center"
          >
            <div className="text-3xl mb-4">{callout.emoji}</div>
            <h3 className="text-2xl font-bold text-white mb-3">{callout.title}</h3>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">{callout.desc}</p>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
