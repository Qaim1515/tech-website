"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative w-full h-screen overflow-hidden flex items-center justify-center text-center">
      {/* 🔹 Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        autoPlay
        loop
        muted
      >
        <source src="/techvideo.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Overlay (dark shade for better text visibility) */}
      <div className="absolute inset-0 bg-black/60 -z-10"></div>

      {/* 🔹 Center Content */}
      <div className="z-10 text-white px-6">
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-[120px] md:text-[160px] font-extrabold leading-tight drop-shadow-[0_0_30px_#00ffff]"
        >
          Welcome to Tech World
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-[30px] md:text-[40px] mt-6 mb-10 text-gray-200 drop-shadow-[0_0_20px_#00ffff]"
        >
          Innovate | Create | Transform the Future
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="px-10 py-5 bg-cyan-500 hover:bg-cyan-600 text-2xl font-semibold rounded-full shadow-lg"
        >
          Explore Now
        </motion.button>
      </div>
    </main>
  );
}
