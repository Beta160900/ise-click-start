"use client";

import { motion } from "framer-motion";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "3D Model", href: "#model-3d" },
  { label: "Gallery", href: "#gallery" },
  { label: "Future", href: "#future" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-[#05060c]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center text-sm font-black text-white">
                K
              </span>
              <span className="font-bold text-xl text-white">KineMech</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              A mechanical interaction system bridging digital input and
              physical motion through bamboo, rope, and keyboard triggers.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 tracking-widest uppercase mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {LINKS.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-slate-500 hover:text-slate-200 text-sm transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 tracking-widest uppercase mb-5">
              Built With
            </h4>
            <div className="flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Three.js", "Framer Motion", "Tailwind CSS"].map(
                (t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs rounded-lg bg-slate-800/70 border border-slate-700/50 text-slate-400"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} KineMech — Engineering Innovation Project
          </p>
          <p className="text-slate-700 text-xs font-mono">
            Bamboo · Rope · Keyboard · Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
