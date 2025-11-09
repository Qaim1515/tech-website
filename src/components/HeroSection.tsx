"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-screen h-screen overflow-hidden flex items-center justify-center m-0 p-0">
      {/* 🔹 Background Video — full cover */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-screen h-screen object-cover z-0"
      >
        <source src="/bg-video.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Overlay shade */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* 🔹 Text + Animation */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-20 text-center text-white"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-9x1 sm:text-9xl md:text-8xl font-extrabold mb-6 text-cyan-300 drop-shadow-[0_0_20px_#00ffff]"
        >
          Welcome to Tech World
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-lg sm:text-9xl md:text-9xl text-gray-200 mb-8 drop-shadow-[0_0_120px_#00ffff]"
        >
          Innovate | Create | Transform the Future
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.1, boxShadow: "0 0 25px #00ffff" }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-4 bg-cyan-500 hover:bg-cyan-600 text-black text-xl font-semibold rounded-full transition"
        >
          Explore Now
        </motion.button>
      </motion.div>
    </section>
  );
}
