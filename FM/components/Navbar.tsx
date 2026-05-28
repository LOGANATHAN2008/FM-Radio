"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Radio } from "lucide-react";
import { languages } from "@/data/fm-stations";

interface NavbarProps {
  activeLanguage: string;
  onLanguageChange: (lang: string) => void;
}

export function Navbar({ activeLanguage, onLanguageChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-panel py-3 shadow-xl" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto justify-center md:justify-start">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-green/80 to-neon-green/20 flex items-center justify-center backdrop-blur-lg shadow-[0_0_15px_rgba(0,255,102,0.3)]">
            <Radio className="w-5 h-5 text-black" />
          </div>
          <span className="text-xl font-bold tracking-wide text-white">Play Station <span className="text-neon-green font-light">Global FM</span></span>
        </div>
        
        <div className="flex items-center gap-2 md:gap-6 text-sm font-medium overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide justify-center">
          {languages.map((lang, idx) => (
            <div key={lang.id} className="flex items-center shrink-0">
               <button 
                 onClick={() => onLanguageChange(lang.id)}
                 className={`transition-all hover:scale-105 ${activeLanguage === lang.id ? "text-neon-green drop-shadow-[0_0_8px_rgba(0,255,102,0.5)]" : "text-white/60 hover:text-white"}`}
               >
                 {lang.label}
               </button>
               {idx < languages.length - 1 && <span className="text-white/20 mx-3 hidden md:inline">|</span>}
            </div>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}
