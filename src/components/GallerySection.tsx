"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";

const ITEMS = [
  {
    type: "image" as const,
    src: "/gallery/servo.png",
    label: "Servo Motor",
    tag: "V2 Component",
    color: "from-cyan-900/40 to-cyan-700/20",
  },
  {
    type: "image" as const,
    src: "/gallery/key.png",
    label: "Keyboard Key",
    tag: "Input Trigger",
    color: "from-slate-900/40 to-slate-700/20",
  },
  {
    type: "image" as const,
    src: "/gallery/bamboo.png",
    label: "Bamboo Material",
    tag: "Structure",
    color: "from-amber-900/40 to-amber-700/20",
  },
  {
    type: "video" as const,
    src: "/gallery/demo.mp4",
    label: "Demo Video",
    tag: "Demo",
    color: "from-rose-900/40 to-rose-700/20",
  },
  {
    type: "image" as const,
    src: "/gallery/assembly.png",
    label: "Full Assembly",
    tag: "V2 Build",
    color: "from-amber-900/40 to-amber-700/20",
  },
  {
    type: "video" as const,
    src: "/gallery/demo2.mp4",
    label: "Mechanism in Action",
    tag: "Demo",
    color: "from-violet-900/40 to-violet-700/20",
  },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};
const item: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

export default function GallerySection() {
  return (
    <section id="gallery" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs font-medium tracking-widest uppercase mb-5">
            Prototype
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-5 tracking-tight">
            Gallery
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Components and demo of the KineMech assembly.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {ITEMS.map((g) => (
            <motion.div
              key={g.label}
              variants={item}
              className="group relative rounded-2xl overflow-hidden border border-slate-800 cursor-pointer"
            >
              {/* Media area */}
              <div className={`h-56 bg-gradient-to-br ${g.color} relative overflow-hidden`}>
                {g.type === "image" ? (
                  <Image
                    src={g.src}
                    alt={g.label}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <video
                    src={g.src}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                )}
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <div>
                  <span className="text-xs font-medium text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 px-2 py-0.5 rounded-full">
                    {g.tag}
                  </span>
                  <p className="text-white font-semibold mt-2">{g.label}</p>
                </div>
              </div>

              {/* Bottom label */}
              <div className="px-5 py-3.5 bg-slate-900/80 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-300 font-medium">{g.label}</span>
                  <span className="text-xs text-slate-600 bg-slate-800 px-2 py-0.5 rounded">{g.tag}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
