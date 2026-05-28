"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Play, Pause, FastForward, Rewind, Volume2, 
  Radio, Home as HomeIcon, TrendingUp, Heart, Clock as ClockIcon,
  Wifi, Battery, ChevronLeft, ChevronRight, Apple,
  Maximize2, Minimize2, Airplay, Menu, X, Share, MoreHorizontal
} from "lucide-react";
import { stations, languages, type FMStation } from "@/data/fm-stations";

export default function Home() {
  const [activeLanguage, setActiveLanguage] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeStation, setActiveStation] = useState<FMStation | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [time, setTime] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [menuBarActive, setMenuBarActive] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const toggleMenu = (menuId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (activeMenu === menuId) {
      setActiveMenu(null);
      setMenuBarActive(false);
    } else {
      setActiveMenu(menuId);
      setMenuBarActive(true);
    }
  };

  const hoverMenu = (menuId: string) => {
    if (menuBarActive) {
      setActiveMenu(menuId);
    }
  };

  const closeAllMenus = () => {
    setActiveMenu(null);
    setMenuBarActive(false);
  };

  const adjustVolume = (change: number) => {
    if (audioRef.current) {
      const currentVol = audioRef.current.volume;
      const newVol = Math.max(0, Math.min(1, currentVol + change));
      audioRef.current.volume = newVol;
      showToast(`Volume: ${Math.round(newVol * 100)}%`);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (audioRef.current.volume > 0) {
        audioRef.current.volume = 0;
        showToast("Muted");
      } else {
        audioRef.current.volume = 1;
        showToast("Unmuted");
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.tagName === 'INPUT') return;

      if (e.code === 'Space') {
        e.preventDefault();
        handlePlayToggle();
      }

      const cmdOrCtrl = e.metaKey || e.ctrlKey;
      if (cmdOrCtrl) {
        if (e.key.toLowerCase() === 'f') {
          e.preventDefault();
          searchInputRef.current?.focus();
          showToast("Searching stations...");
        }
        if (e.key.toLowerCase() === 'n') {
          e.preventDefault();
          showToast('New Station triggered');
        }
        if (e.key.toLowerCase() === 'o') {
          e.preventDefault();
          showToast('Open Stream URL triggered');
        }
        if (e.key.toLowerCase() === 'd') {
          e.preventDefault();
          showToast('Added to Favorites');
        }
        if (e.key.toLowerCase() === 'q') {
          e.preventDefault();
          showToast('Quit application');
        }
      }

      if (e.ctrlKey && e.metaKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setIsFullscreen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    
    const handleGlobalClick = () => {
      closeAllMenus();
    };
    window.addEventListener('click', handleGlobalClick);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleGlobalClick);
    };
  }, [activeStation, isPlaying]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleShare = () => {
    if (!activeStation) {
      showToast("Play a station first to share!");
      return;
    }
    if (navigator.share) {
      navigator.share({
        title: activeStation.name,
        text: `Listening to ${activeStation.name} on Loga FM Radio!`,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast("Link copied to clipboard!");
    }
  };

  const handlePlayToggle = (station?: FMStation) => {
    if (station) {
      if (activeStation?.id === station.id) {
        if (isPlaying) {
          audioRef.current?.pause();
          setIsPlaying(false);
        } else {
          audioRef.current?.play().catch(e => console.log(e));
          setIsPlaying(true);
        }
      } else {
        setActiveStation(station);
        setIsPlaying(true);
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.src = station.url;
            audioRef.current.play().catch(e => console.log(e));
          }
        }, 50);
      }
    } else if (activeStation) {
       // Toggle current
       if (isPlaying) {
         audioRef.current?.pause();
         setIsPlaying(false);
       } else {
         audioRef.current?.play().catch(e => console.log(e));
         setIsPlaying(true);
       }
    }
  };

  const currentList = stations.filter(s => 
    (activeLanguage === "All" || s.language === activeLanguage) && 
    (s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     s.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="bg-sonoma h-screen w-screen flex flex-col font-sans relative overflow-hidden select-none">
      
      {/* Top Menu Bar (macOS style) */}
      <div className="h-7 w-full glass-panel border-b border-white/5 flex items-center justify-between px-4 text-[13px] text-white/90 z-40 absolute top-0 left-0 right-0">
        <div className="flex items-center gap-2 font-medium">
          <div className="relative flex items-center mr-2">
            <img src="/logo.png" alt="Loga FM Radio Logo" className="w-4 h-4 object-contain drop-shadow-md mr-1" />
            <span className="font-bold">Loga FM Radio</span>
          </div>

          {/* File Menu */}
          <div className="relative">
            <button 
              onClick={(e) => toggleMenu('file-menu', e)}
              onMouseEnter={() => hoverMenu('file-menu')}
              className={`menu-trigger text-white/90 hover:bg-white/10 px-2 py-0.5 rounded cursor-default select-none hidden sm:block focus:outline-none ${activeMenu === 'file-menu' ? 'active' : ''}`}
            >
              File
            </button>
            {activeMenu === 'file-menu' && (
              <div className="menu-dropdown absolute top-full left-0 mt-1 w-64 z-50 show">
                <div className="menu-item" onClick={() => showToast('New Station triggered')}>New Station <span className="menu-shortcut">⌘N</span></div>
                <div className="menu-item" onClick={() => showToast('Open Stream URL triggered')}>Open Stream URL <span className="menu-shortcut">⌘O</span></div>
                <div className="menu-item" onClick={() => showToast('Added to Favorites')}>Add to Favorites <span className="menu-shortcut">⌘D</span></div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Import Playlist triggered')}>Import Playlist</div>
                <div className="menu-item" onClick={() => showToast('Export Playlist triggered')}>Export Playlist</div>
                <div className="menu-separator"></div>
                <div className="menu-item menu-item-disabled">Recently Played</div>
                <div className="menu-item" onClick={() => showToast('Settings triggered')}>Settings</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => setIsFullscreen(false)}>Exit Fullscreen</div>
                <div className="menu-item" onClick={() => showToast('Quit application')}>Quit Loga FM Radio <span className="menu-shortcut">⌘Q</span></div>
              </div>
            )}
          </div>

          {/* Edit Menu */}
          <div className="relative">
            <button 
              onClick={(e) => toggleMenu('edit-menu', e)}
              onMouseEnter={() => hoverMenu('edit-menu')}
              className={`menu-trigger text-white/90 hover:bg-white/10 px-2 py-0.5 rounded cursor-default select-none hidden sm:block focus:outline-none ${activeMenu === 'edit-menu' ? 'active' : ''}`}
            >
              Edit
            </button>
            {activeMenu === 'edit-menu' && (
              <div className="menu-dropdown absolute top-full left-0 mt-1 w-52 z-50 show">
                <div className="menu-item menu-item-disabled">Undo <span className="menu-shortcut">⌘Z</span></div>
                <div className="menu-item menu-item-disabled">Redo <span className="menu-shortcut">⇧⌘Z</span></div>
                <div className="menu-separator"></div>
                <div className="menu-item menu-item-disabled">Cut <span className="menu-shortcut">⌘X</span></div>
                <div className="menu-item menu-item-disabled">Copy <span className="menu-shortcut">⌘C</span></div>
                <div className="menu-item menu-item-disabled">Paste <span className="menu-shortcut">⌘V</span></div>
                <div className="menu-item menu-item-disabled">Select All <span className="menu-shortcut">⌘A</span></div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => searchInputRef.current?.focus()}>Search Radio <span className="menu-shortcut">⌘F</span></div>
                <div className="menu-item" onClick={() => searchInputRef.current?.focus()}>Find Station</div>
              </div>
            )}
          </div>

          {/* View Menu */}
          <div className="relative">
            <button 
              onClick={(e) => toggleMenu('view-menu', e)}
              onMouseEnter={() => hoverMenu('view-menu')}
              className={`menu-trigger text-white/90 hover:bg-white/10 px-2 py-0.5 rounded cursor-default select-none hidden sm:block focus:outline-none ${activeMenu === 'view-menu' ? 'active' : ''}`}
            >
              View
            </button>
            {activeMenu === 'view-menu' && (
              <div className="menu-dropdown absolute top-full left-0 mt-1 w-56 z-50 show">
                <div className="menu-item" onClick={() => setIsFullscreen(true)}>Full Screen Player <span className="menu-shortcut">⌃⌘F</span></div>
                <div className="menu-item" onClick={() => showToast('Mini Player Mode')}>Mini Player</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => setSidebarVisible(true)}>Show Sidebar</div>
                <div className="menu-item" onClick={() => setSidebarVisible(false)}>Hide Sidebar</div>
                <div className="menu-item" onClick={() => showToast('Lyrics mode toggled')}>Toggle Lyrics Style View</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Zoomed In')}>Zoom In <span className="menu-shortcut">⌘+</span></div>
                <div className="menu-item" onClick={() => showToast('Zoomed Out')}>Zoom Out <span className="menu-shortcut">⌘-</span></div>
                <div className="menu-item" onClick={() => showToast('Layout Reset')}>Reset Layout</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Developer Mode Enabled')}>Developer Mode</div>
              </div>
            )}
          </div>

          {/* Playback Menu */}
          <div className="relative">
            <button 
              onClick={(e) => toggleMenu('playback-menu', e)}
              onMouseEnter={() => hoverMenu('playback-menu')}
              className={`menu-trigger text-white/90 hover:bg-white/10 px-2 py-0.5 rounded cursor-default select-none hidden md:block focus:outline-none ${activeMenu === 'playback-menu' ? 'active' : ''}`}
            >
              Playback
            </button>
            {activeMenu === 'playback-menu' && (
              <div className="menu-dropdown absolute top-full left-0 mt-1 w-60 z-50 show">
                <div className="menu-item" onClick={() => handlePlayToggle()}>Play/Pause <span className="menu-shortcut">Space</span></div>
                <div className="menu-item" onClick={() => showToast('Skipping forward')}>Next Station <span className="menu-shortcut">⌘→</span></div>
                <div className="menu-item" onClick={() => showToast('Skipping backward')}>Previous Station <span className="menu-shortcut">⌘←</span></div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Shuffling station list')}>Shuffle Radios</div>
                <div className="menu-item" onClick={() => showToast('Repeat toggled')}>Repeat Current</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => adjustVolume(0.1)}>Volume Up <span className="menu-shortcut">⌥⌘↑</span></div>
                <div className="menu-item" onClick={() => adjustVolume(-0.1)}>Volume Down <span className="menu-shortcut">⌥⌘↓</span></div>
                <div className="menu-item" onClick={() => toggleMute()}>Mute Audio <span className="menu-shortcut">⌥⌘M</span></div>
                <div className="menu-separator"></div>
                <div className="relative group/sub">
                  <div className="menu-item justify-between">
                    <span>Audio Quality</span>
                    <span>▶</span>
                  </div>
                  <div className="absolute left-full top-0 ml-1 w-32 menu-dropdown hidden group-hover/sub:block show">
                    <div className="menu-item" onClick={() => showToast('Quality: Low')}>Low</div>
                    <div className="menu-item" onClick={() => showToast('Quality: Medium')}>Medium</div>
                    <div className="menu-item" onClick={() => showToast('Quality: HD')}>HD</div>
                    <div className="menu-item font-semibold text-neon-green" onClick={() => showToast('Quality: FLAC')}>FLAC</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Window Menu */}
          <div className="relative">
            <button 
              onClick={(e) => toggleMenu('window-menu', e)}
              onMouseEnter={() => hoverMenu('window-menu')}
              className={`menu-trigger text-white/90 hover:bg-white/10 px-2 py-0.5 rounded cursor-default select-none hidden md:block focus:outline-none ${activeMenu === 'window-menu' ? 'active' : ''}`}
            >
              Window
            </button>
            {activeMenu === 'window-menu' && (
              <div className="menu-dropdown absolute top-full left-0 mt-1 w-56 z-50 show">
                <div className="menu-item" onClick={() => showToast('Window minimized')}>Minimize <span className="menu-shortcut">⌘M</span></div>
                <div className="menu-item" onClick={() => showToast('Window maximized')}>Maximize</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Floating player enabled')}>Floating Player</div>
                <div className="menu-item" onClick={() => showToast('Equalizer opened')}>Open Equalizer</div>
                <div className="menu-item" onClick={() => showToast('Visualizer opened')}>Open Visualizer</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Brought all windows to front')}>Bring All to Front</div>
              </div>
            )}
          </div>

          {/* Help Menu */}
          <div className="relative">
            <button 
              onClick={(e) => toggleMenu('help-menu', e)}
              onMouseEnter={() => hoverMenu('help-menu')}
              className={`menu-trigger text-white/90 hover:bg-white/10 px-2 py-0.5 rounded cursor-default select-none hidden md:block focus:outline-none ${activeMenu === 'help-menu' ? 'active' : ''}`}
            >
              Help
            </button>
            {activeMenu === 'help-menu' && (
              <div className="menu-dropdown absolute top-full left-0 mt-1 w-64 z-50 show">
                <div className="menu-item" onClick={() => showToast('About Loga FM Radio v2.0')}>About Loga FM Radio</div>
                <div className="menu-item" onClick={() => showToast('Keyboard shortcuts menu')}>Keyboard Shortcuts</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Redirecting to help...')}>Streaming Help</div>
                <div className="menu-item" onClick={() => showToast('Opening support ticket...')}>Contact Support</div>
                <div className="menu-item" onClick={() => showToast('Crash reporter opened')}>Report Bug</div>
                <div className="menu-separator"></div>
                <div className="menu-item" onClick={() => showToast('Loga FM is up to date!')}>Check for Updates</div>
                <div className="menu-item" onClick={() => showToast('Opening official website...')}>Website</div>
                <div className="menu-item" onClick={() => showToast('Redirecting to Discord...')}>Community Discord</div>
              </div>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4 text-white/80">
          {isPlaying && activeStation && (
            <span className="text-[#1ed760] flex items-center gap-2 text-xs font-medium">
              <svg className="w-3 h-3 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
              <span className="max-w-[150px] truncate">{activeStation.name}</span>
            </span>
          )}
          <Wifi className="w-4 h-4 hidden sm:block" />
          <Battery className="w-4 h-4 hidden sm:block" />
          <span className="font-medium">{time}</span>
        </div>
      </div>

      {/* Main Application Area */}
      <div className="flex flex-1 pt-7 h-full w-full overflow-hidden relative z-10">
        
        {/* Left Sidebar */}
        <div className={`w-[240px] glass-sidebar h-full border-r border-white/5 flex flex-col pt-6 pb-24 shrink-0 z-30 transition-all duration-300 ${sidebarVisible ? 'flex' : 'hidden'}`}>
          
          <div className="px-4 mb-5">
            <div className="bg-black/40 border border-white/10 rounded-md px-2.5 py-1.5 flex items-center gap-2 focus-within:border-white/30 transition-colors shadow-inner">
              <Search className="w-3.5 h-3.5 text-white/50" />
              <input 
                ref={searchInputRef}
                type="text" 
                placeholder="Search" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-[13px] text-white placeholder-white/40 w-full"
              />
            </div>
          </div>

          <div className="px-3 text-[11px] font-semibold text-white/40 mb-1 ml-3">Loga FM</div>
          <div className="flex flex-col px-3 gap-0.5 mb-5 text-[13px] text-white/80">
            <div 
              onClick={() => setActiveLanguage("All")}
              className={`flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md transition-colors ${activeLanguage === "All" ? "bg-white/10 text-white font-semibold" : "hover:bg-white/5"}`}
            >
              <HomeIcon className={`w-4 h-4 ${activeLanguage === "All" ? "text-[#1ed760]" : "text-white/50"}`} /> 
              Home
            </div>
            <div className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md hover:bg-white/5">
              <Radio className="w-4 h-4 text-white/50" /> Radio
            </div>
            <div className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md hover:bg-white/5">
              <TrendingUp className="w-4 h-4 text-white/50" /> Trending
            </div>
          </div>

          <div className="px-3 text-[11px] font-semibold text-white/40 mb-1 ml-3 mt-1">Library</div>
          <div className="flex flex-col px-3 gap-0.5 mb-5 text-[13px] text-white/80">
            <div className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md hover:bg-white/5">
              <ClockIcon className="w-4 h-4 text-white/50" /> Recently Played
            </div>
            <div className="flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md hover:bg-white/5">
              <Heart className="w-4 h-4 text-white/50" /> Favorites
            </div>
          </div>

          <div className="px-3 text-[11px] font-semibold text-white/40 mb-1 ml-3 mt-1">Languages</div>
          <div className="flex flex-col px-3 gap-0.5 text-[13px] text-white/80 overflow-y-auto">
            {languages.map(lang => (
              <div 
                key={lang.id}
                onClick={() => setActiveLanguage(lang.id)}
                className={`flex items-center gap-2.5 px-3 py-1.5 cursor-pointer rounded-md transition-colors ${activeLanguage === lang.id ? "bg-white/10 text-white font-semibold" : "hover:bg-white/5"}`}
              >
                <div className={`w-2 h-2 rounded-full ${activeLanguage === lang.id ? "bg-[#1ed760]" : "bg-white/20"}`} />
                {lang.label}
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 h-full overflow-y-auto pb-32">
          <div className="p-6 md:p-10 max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-6">
              <h1 className="text-[28px] font-bold text-white tracking-tight">
                {activeLanguage === "All" ? "Listen Now" : `${activeLanguage} Radios`}
              </h1>
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLanguage + searchQuery}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeLanguage === "Kannada" ? (
                   <div className="flex items-center justify-center py-20">
                     <div className="glass-panel p-8 rounded-2xl flex flex-col items-center text-center max-w-sm border-white/5 mac-shadow">
                       <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-white/50 shadow-inner">
                         <Rocket className="w-8 h-8" />
                       </div>
                       <h3 className="text-xl font-bold mb-1">Coming Soon 2026</h3>
                       <p className="text-[13px] text-white/50">Kannada FM stations are launching soon.</p>
                     </div>
                   </div>
                ) : currentList.length === 0 ? (
                   <div className="flex items-center justify-center py-20 text-white/40">
                     No stations found matching your search.
                   </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 md:gap-6">
                    {currentList.map(station => {
                      const isActive = activeStation?.id === station.id;
                      const isStationPlaying = isActive && isPlaying;
                      return (
                        <div 
                          key={station.id} 
                          className="group cursor-pointer flex flex-col gap-2 transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_15px_30px_rgba(0,0,0,0.4)]"
                          onClick={() => handlePlayToggle(station)}
                        >
                          <div className="relative w-full aspect-square rounded-[10px] overflow-hidden bg-white/5 border border-white/10 shadow-lg">
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                              <img src="/logo.png" className="w-full h-full object-cover opacity-80" alt="Cover" />
                            </div>
                            
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center backdrop-blur-[2px] transition-opacity duration-300">
                              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-white/20 hover:scale-110 hover:bg-white/30 transition-all">
                                {isStationPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-1" />}
                              </div>
                            </div>
                            
                            {isActive && (
                              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#1ed760] shadow-[0_0_8px_#1ed760] animate-pulse" />
                            )}
                          </div>
                          <div className="px-0.5">
                            <h3 className="text-[13px] font-semibold text-white/90 truncate leading-tight">{station.name}</h3>
                            <p className="text-[11px] text-white/50 truncate mt-0.5">{station.description}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Player Dock */}
      <div 
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 w-[95%] max-w-4xl glass-panel mac-shadow rounded-[14px] h-[72px] px-4 flex items-center justify-between z-40 transition-transform duration-500 border border-white/20 ${activeStation ? 'translate-y-0' : 'translate-y-32'}`}
      >
        <audio ref={audioRef} />
        
        {/* Left */}
        <div className="flex items-center gap-3 w-1/3 min-w-0">
          <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/5 flex items-center justify-center overflow-hidden shrink-0 shadow-md">
            <img src="/logo.png" className="w-full h-full object-cover" alt="Cover" />
          </div>
          <div className="flex flex-col overflow-hidden min-w-0">
            <h4 className="text-[13px] font-semibold text-white truncate">
              {activeStation?.name || "Select a Station"}
            </h4>
            <p className="text-[11px] text-white/50 truncate">Loga FM Radio</p>
          </div>
        </div>

        {/* Center */}
        <div className="flex flex-col items-center justify-center w-1/3 gap-1">
          <div className="flex items-center gap-5">
            <button className="text-white/50 hover:text-white transition-colors"><Rewind className="w-4 h-4 fill-current" /></button>
            <button 
              onClick={(e) => { e.stopPropagation(); handlePlayToggle(); }}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white text-black hover:scale-105 transition-transform shadow-md"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <button className="text-white/50 hover:text-white transition-colors"><FastForward className="w-4 h-4 fill-current" /></button>
          </div>
          <div className="flex items-center gap-2 w-full max-w-[200px]">
            <span className="text-[10px] text-white/40 font-bold">LIVE</span>
            <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden relative">
              <div className="w-full h-full bg-white/40"></div>
            </div>
            {isPlaying && (
              <div className="flex items-end gap-[2px] h-3 w-4 ml-1">
                <div className="eq-bar"></div><div className="eq-bar"></div><div className="eq-bar"></div>
              </div>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center justify-end gap-3 w-1/3">
          <Volume2 className="w-4 h-4 text-white/50" />
          <input 
            type="range" 
            min="0" max="1" step="0.01" defaultValue="1" 
            onChange={(e) => { if(audioRef.current) audioRef.current.volume = Number(e.target.value); }}
            className="w-20"
          />
          <button onClick={() => setIsFullscreen(true)} className="ml-2 w-7 h-7 rounded-md hover:bg-white/10 flex items-center justify-center transition-colors text-white/60 hover:text-white">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Cinematic Full Screen Player */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, pointerEvents: "none" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-black overflow-hidden origin-bottom"
          >
            {/* Dynamic Background */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10 pointer-events-none"></div>
              <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] animate-pulse-slow"></div>
              <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Top Bar */}
            <div className="relative z-10 w-full h-14 flex items-center justify-between px-6 pt-4">
              <div className="flex items-center gap-2 group cursor-pointer" onClick={() => setIsFullscreen(false)}>
                <div className="w-3 h-3 rounded-full bg-[#ff5f56] flex items-center justify-center hover:scale-105 transition-transform shadow-[0_0_10px_rgba(255,95,86,0.6)]">
                  <X className="w-2 h-2 opacity-0 group-hover:opacity-100 text-black/50" />
                </div>
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:scale-105 transition-transform shadow-[0_0_10px_rgba(255,189,46,0.6)]"></div>
                <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:scale-105 transition-transform shadow-[0_0_10px_rgba(39,201,63,0.6)]"></div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#1ed760] animate-pulse shadow-[0_0_8px_#1ed760]"></span>
                <span className="text-[10px] font-bold tracking-widest text-white/80 uppercase">Live Radio Stream</span>
              </div>
              <div className="w-10"></div> 
            </div>

            {/* Center Area */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 w-full max-w-3xl mx-auto mt-4">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-2xl md:rounded-[32px] overflow-hidden mb-12 shadow-[0_40px_80px_rgba(0,0,0,0.7)] mac-shadow bg-white/5 flex items-center justify-center border border-white/10 group"
              >
                <img src="/logo.png" className="absolute inset-0 w-full h-full object-cover z-0 opacity-90" alt="Cover" />
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-0 bg-white/5 blur-3xl z-0 rounded-full opacity-50 transition-opacity duration-1000"></div>
              </motion.div>

              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center flex flex-col items-center w-full"
              >
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-2 truncate w-full px-4 drop-shadow-xl">
                  {activeStation?.name || "Select a Station"}
                </h2>
                <h3 className="text-lg sm:text-xl text-white/50 font-medium mb-10 drop-shadow-md">
                  {activeStation?.description || "Loga FM Radio"}
                </h3>
                
                <div className="w-full max-w-xl flex items-center gap-4 text-xs font-medium text-white/50 mb-10 px-4">
                  <span className="tracking-widest">LIVE</span>
                  <div className="flex-1 h-1 bg-white/10 rounded-full overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full w-[200%] bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[shimmer_2s_infinite_linear]"></div>
                    <div className="h-full bg-white/80 w-full rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"></div>
                  </div>
                  {isPlaying && (
                    <div className="flex items-end gap-[2px] h-3 w-4">
                      <div className="eq-bar bg-white"></div><div className="eq-bar bg-white"></div><div className="eq-bar bg-white"></div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Floating Controls */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="relative z-10 w-full pb-12 flex justify-center px-4 mt-auto"
            >
              <div className="glass-panel mac-shadow rounded-full px-8 py-4 flex items-center gap-6 sm:gap-12 border border-white/10 hover:border-white/20 transition-colors backdrop-blur-[60px] relative">
                <button onClick={handleShare} className="text-white/40 hover:text-white transition-all hover:scale-110"><Share className="w-5 h-5" /></button>
                <button onClick={() => { if(audioRef.current) audioRef.current.currentTime -= 10; }} className="text-white/50 hover:text-white transition-all hover:scale-110"><Rewind className="w-7 h-7 fill-current" /></button>
                <button 
                  onClick={() => handlePlayToggle()}
                  className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform shadow-[0_10px_30px_rgba(255,255,255,0.2)]"
                >
                  {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                </button>
                <button onClick={() => { if(audioRef.current) audioRef.current.currentTime += 10; }} className="text-white/50 hover:text-white transition-all hover:scale-110"><FastForward className="w-7 h-7 fill-current" /></button>
                <div className="relative">
                  <button onClick={(e) => { e.stopPropagation(); setShowMoreMenu(!showMoreMenu); }} className="text-white/40 hover:text-white transition-all hover:scale-110"><MoreHorizontal className="w-5 h-5" /></button>
                  <AnimatePresence>
                    {showMoreMenu && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="absolute bottom-full right-0 mb-6 w-48 glass-panel rounded-xl py-2 shadow-[0_20px_40px_rgba(0,0,0,0.5)] border border-white/20 origin-bottom-right"
                      >
                        <button onClick={() => { showToast('Added to Favorites'); setShowMoreMenu(false); }} className="w-full text-left px-4 py-2 text-[13px] text-white/90 hover:bg-white/10 transition-colors flex items-center gap-3">
                          <Heart className="w-4 h-4 text-white/50" /> Add to Favorites
                        </button>
                        <button onClick={() => { showToast('Audio Quality: High (Flac)'); setShowMoreMenu(false); }} className="w-full text-left px-4 py-2 text-[13px] text-white/90 hover:bg-white/10 transition-colors flex items-center gap-3">
                          <Radio className="w-4 h-4 text-white/50" /> Audio Quality
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Toast */}
      <div 
        className={`fixed top-20 left-1/2 -translate-x-1/2 z-[200] glass-panel px-6 py-3 rounded-full text-[13px] font-medium text-white shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 pointer-events-none ${toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
      >
        {toastMessage}
      </div>

    </div>
  );
}
