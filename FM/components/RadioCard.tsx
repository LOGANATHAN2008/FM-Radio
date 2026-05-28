"use client";

import { motion } from "framer-motion";
import { Play, Pause, Heart, Share2, Radio as RadioIcon } from "lucide-react";
import type { FMStation } from "@/data/fm-stations";

interface RadioCardProps {
  station: FMStation;
  isPlaying: boolean;
  isActive: boolean;
  onPlay: (station: FMStation) => void;
}

export function RadioCard({ station, isPlaying, isActive, onPlay }: RadioCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="glass-card rounded-3xl p-5 relative overflow-hidden group border border-white/5 hover:border-white/10 transition-all duration-300"
    >
      {/* Glow Effect */}
      {isActive && (
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-green/0 via-neon-green/10 to-neon-green/0 opacity-50 blur-xl transition-all duration-1000 group-hover:opacity-100 animate-pulse-slow pointer-events-none"></div>
      )}
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shadow-inner relative group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-all duration-300">
             {station.logoUrl ? (
               <img src={station.logoUrl} alt={station.name} className="w-full h-full object-cover" />
             ) : (
               <RadioIcon className="w-8 h-8 text-neon-green/70" />
             )}
          </div>
          <div className="flex flex-col items-end">
            <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/60 mb-2">
              {station.country}
            </span>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-red-500/10 border border-red-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
              <span className="text-[10px] font-bold text-red-500 tracking-wider">LIVE</span>
            </div>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{station.name}</h3>
        <p className="text-sm text-white/50 line-clamp-2 mb-6 h-10 leading-relaxed">{station.description}</p>
        
        <div className="flex items-center justify-between">
          <button 
            onClick={() => onPlay(station)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
              isActive && isPlaying 
                ? "bg-neon-green text-black shadow-[0_0_20px_rgba(0,255,102,0.4)] hover:shadow-[0_0_30px_rgba(0,255,102,0.6)] hover:scale-105" 
                : "bg-white/10 text-white hover:bg-white/20 hover:scale-105"
            }`}
          >
            {isActive && isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-1" />
            )}
          </button>
          
          <div className="flex items-center gap-2">
            {isActive && isPlaying && (
              <div className="flex items-end gap-[3px] h-6 mr-2">
                <div className="w-1 bg-neon-green rounded-t-sm equalizer-bar"></div>
                <div className="w-1 bg-neon-green rounded-t-sm equalizer-bar"></div>
                <div className="w-1 bg-neon-green rounded-t-sm equalizer-bar"></div>
                <div className="w-1 bg-neon-green rounded-t-sm equalizer-bar"></div>
              </div>
            )}
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              <Heart className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
