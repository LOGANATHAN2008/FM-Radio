"use client";

import { motion } from "framer-motion";

export function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-dark text-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 rounded-full border-t-2 border-neon-green animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-2 border-white/50 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <div className="absolute inset-4 rounded-full border-b-2 border-neon-green/30 animate-spin" style={{ animationDuration: '2s' }}></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 rounded-full bg-neon-green/20 animate-pulse-slow backdrop-blur-md"></div>
          </div>
        </div>
        <h2 className="text-2xl font-light tracking-widest text-white/90">
          Loading Global FM Experience...
        </h2>
      </motion.div>
    </div>
  );
}
