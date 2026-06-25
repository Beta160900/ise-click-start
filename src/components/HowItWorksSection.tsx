"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS_V1 = [
  {
    num: "01",
    icon: "⌨️",
    color: "from-cyan-500/20 to-cyan-700/10",
    border: "border-cyan-500/30",
    accent: "text-cyan-400",
    title: "Key is Pressed",
    desc: "The user presses a keyboard key. The key cap travels approximately 4mm downward, generating a physical displacement force. This mechanical depression is the system's entry point — converting human intention into motion.",
    tech: "Input · Physical displacement · 4mm travel",
  },
  {
    num: "02",
    icon: "🪢",
    color: "from-violet-500/20 to-violet-700/10",
    border: "border-violet-500/30",
    accent: "text-violet-400",
    title: "Force Transfers to Rope",
    desc: "The key depression creates tension in the rope attached to its underside. The rope transmits this force along its length via tensile stress — carrying mechanical energy efficiently from the input point to the bamboo structure.",
    tech: "Tension · Force transmission · Tensile mechanics",
  },
  {
    num: "03",
    icon: "🎋",
    color: "from-amber-500/20 to-amber-700/10",
    border: "border-amber-500/30",
    accent: "text-amber-400",
    title: "Rope Pulls Bamboo Arm",
    desc: "The tensioned rope acts on the bamboo lever arm, pulling one end downward. Bamboo's natural rigidity and light weight make it an ideal lever material — it transmits the force across its full length with minimal flex loss.",
    tech: "Lever mechanics · Bamboo rigidity · Force multiplication",
  },
  {
    num: "04",
    icon: "⚡",
    color: "from-emerald-500/20 to-emerald-700/10",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
    title: "Mechanical Output Triggered",
    desc: "The far end of the bamboo lever arm rises, completing the mechanical action. The digital keystroke has been converted into a visible, physical displacement — demonstrating a complete input-to-output mechanical chain.",
    tech: "Output motion · Mechanical advantage · Lever action",
  },
];

const STEPS_V2 = [
  {
    num: "01",
    icon: "⌨️",
    color: "from-cyan-500/20 to-cyan-700/10",
    border: "border-cyan-500/30",
    accent: "text-cyan-400",
    title: "Keyboard Key",
    desc: "The user presses a keyboard key which sends a digital signal. Unlike Version 1, this keystroke is captured electronically — bridging the human-computer interface with the physical world.",
    tech: "Input · Digital signal · HID interface",
  },
  {
    num: "02",
    icon: "🟦",
    color: "from-blue-500/20 to-blue-700/10",
    border: "border-blue-500/30",
    accent: "text-blue-400",
    title: "Arduino Nano",
    desc: "An Arduino Nano microcontroller reads the keypress signal and processes it in firmware. It acts as the brain of the system — translating a digital event into a precise electrical command for the actuator.",
    tech: "Microcontroller · Firmware logic · PWM output",
  },
  {
    num: "03",
    icon: "⚙️",
    color: "from-violet-500/20 to-violet-700/10",
    border: "border-violet-500/30",
    accent: "text-violet-400",
    title: "Servo Motor",
    desc: "The Arduino drives a servo motor with a PWM signal. The servo converts electrical energy into precise rotational motion, providing controlled angular displacement to actuate the mechanical linkage.",
    tech: "Electro-mechanical · PWM control · Angular displacement",
  },
  {
    num: "04",
    icon: "🪢",
    color: "from-amber-500/20 to-amber-700/10",
    border: "border-amber-500/30",
    accent: "text-amber-400",
    title: "Pulls Rope",
    desc: "The servo's rotation pulls a rope attached to its arm. The rope acts as a flexible mechanical linkage, transmitting tensile force from the servo to the valve mechanism across the bamboo structure.",
    tech: "Rope linkage · Tension · Mechanical transmission",
  },
  {
    num: "05",
    icon: "🚰",
    color: "from-orange-500/20 to-orange-700/10",
    border: "border-orange-500/30",
    accent: "text-orange-400",
    title: "Opens Valve",
    desc: "The rope tension actuates the water valve, pulling it open against gravity. The bamboo frame supports the valve mechanism precisely, ensuring consistent actuation geometry every time the key is pressed.",
    tech: "Valve actuation · Gravity counterbalance · Flow control",
  },
  {
    num: "06",
    icon: "💧",
    color: "from-emerald-500/20 to-emerald-700/10",
    border: "border-emerald-500/30",
    accent: "text-emerald-400",
    title: "Water Flows",
    desc: "Water flows from the reservoir through the opened valve. A single keystroke has triggered a complete electro-mechanical chain — from digital input to physical fluid output — demonstrating KineMech V2's full capability.",
    tech: "Fluid output · End-to-end automation · Complete chain",
  },
];

const FLOW_V1 = ["Key Press", "→", "Rope Tension", "→", "Bamboo Lever", "→", "Output Motion"];
const FLOW_V2 = ["Key Press", "→", "Arduino", "→", "Servo", "→", "Rope", "→", "Valve", "→", "Water Flows"];

export default function HowItWorksSection() {
  const [version, setVersion] = useState<1 | 2>(1);
  const steps = version === 1 ? STEPS_V1 : STEPS_V2;
  const flow = version === 1 ? FLOW_V1 : FLOW_V2;

  return (
    <section id="how-it-works" className="py-28 px-6 relative">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-medium tracking-widest uppercase mb-5">
            The Mechanism
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            {version === 1
              ? "Four sequential steps transform a keyboard keystroke into controlled physical motion."
              : "Six steps bridge digital input and physical fluid output through electronics and mechanics."}
          </p>
        </motion.div>

        {/* Version tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-14"
        >
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800">
            <button
              onClick={() => setVersion(1)}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold font-mono transition-all duration-200 ${
                version === 1
                  ? "bg-cyan-500/20 border border-cyan-500/40 text-cyan-400"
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
        </motion.div>

        {/* Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={version}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="relative"
          >
            {/* Vertical connector line */}
            <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-cyan-500/40 via-violet-500/30 to-emerald-500/40 hidden sm:block" />

            <div className="flex flex-col gap-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="flex gap-6 items-start"
                >
                  {/* Left icon */}
                  <div className="flex flex-col items-center flex-shrink-0 hidden sm:flex">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} border ${step.border} flex items-center justify-center text-2xl relative z-10`}
                    >
                      {step.icon}
                    </div>
                    <div className={`mt-2 text-xs font-mono ${step.accent} opacity-60`}>
                      {step.num}
                    </div>
                  </div>

                  {/* Card */}
                  <div
                    className={`flex-1 rounded-2xl bg-gradient-to-br ${step.color} border ${step.border} p-7 hover:scale-[1.01] transition-transform duration-300`}
                  >
                    <div className="flex items-center gap-3 sm:hidden mb-4">
                      <span className="text-2xl">{step.icon}</span>
                      <span className={`text-xs font-mono ${step.accent} font-bold`}>
                        STEP {step.num}
                      </span>
                    </div>
                    <h3 className={`text-xl font-bold mb-3 ${step.accent}`}>{step.title}</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-5">{step.desc}</p>
                    <div className="text-xs text-slate-600 font-mono">{step.tech}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Summary flow */}
        <motion.div
          key={`flow-${version}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-2 text-sm text-slate-500"
        >
          {flow.map((t, i) => (
            <span
              key={i}
              className={
                t === "→"
                  ? "text-slate-700"
                  : "px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700/50 text-slate-400 text-xs font-mono"
              }
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
