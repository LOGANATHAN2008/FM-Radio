"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Radio as RadioIcon, Maximize2 } from "lucide-react";
import type { FMStation } from "@/data/fm-stations";

interface PlayerProps {
  station: FMStation | null;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export function Player({ station, isPlaying, onTogglePlay }: PlayerProps) {
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    if (!station) return;
    
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.log("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, station]);

  return (
    <AnimatePresence>
      {station && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl z-50 glass-panel rounded-3xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/10"
        >
          {/* Audio Element */}
          <audio ref={audioRef} src={station.url} />

          {/* Left: Info */}
          <div className="flex items-center gap-4 w-full md:w-1/3">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
               {station.logoUrl ? (
                 <img src={station.logoUrl} alt={station.name} className="w-full h-full object-cover" />
               ) : (
                 <RadioIcon className="w-6 h-6 text-neon-green/70" />
               )}
            </div>
            <div className="flex flex-col overflow-hidden">
              <h4 className="text-white font-bold truncate">{station.name}</h4>
              <p className="text-white/50 text-xs truncate flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                Live Broadcast
              </p>
            </div>
          </div>

          {/* Center: Controls */}
          <div className="flex items-center justify-center gap-6 w-full md:w-1/3">
             <button 
                onClick={onTogglePlay}
                className="w-16 h-16 rounded-full bg-neon-green text-black flex items-center justify-center shadow-[0_0_20px_rgba(0,255,102,0.3)] hover:scale-105 hover:shadow-[0_0_30px_rgba(0,255,102,0.5)] transition-all"
             >
                {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
             </button>
             {isPlaying && (
                <div className="flex items-end gap-1 h-8 w-12">
                  <div className="w-1.5 bg-neon-green rounded-t-sm equalizer-bar"></div>
                  <div className="w-1.5 bg-neon-green rounded-t-sm equalizer-bar"></div>
                  <div className="w-1.5 bg-neon-green rounded-t-sm equalizer-bar"></div>
                  <div className="w-1.5 bg-neon-green rounded-t-sm equalizer-bar"></div>
                </div>
             )}
          </div>

          {/* Right: Volume & Options */}
          <div className="flex items-center justify-end gap-4 w-full md:w-1/3">
            <button onClick={() => setIsMuted(!isMuted)} className="text-white/50 hover:text-white transition-colors">
              {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={isMuted ? 0 : volume}
              onChange={(e) => {
                setVolume(parseFloat(e.target.value));
                if (parseFloat(e.target.value) > 0) setIsMuted(false);
              }}
              className="w-24 h-1 bg-white/20 rounded-full appearance-none outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-neon-green cursor-pointer"
            />
            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors ml-2 hidden sm:flex">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
