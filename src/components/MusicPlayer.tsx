import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Radio } from 'lucide-react';

const TRACKS = [
  { 
    id: 1, 
    title: 'Neon Dreams', 
    artist: 'AI Gen Grooves (SoundHelix)', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    duration: '6:12'
  },
  { 
    id: 2, 
    title: 'Synthwave Matrix', 
    artist: 'Neural Network (SoundHelix)', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    duration: '7:05'
  },
  { 
    id: 3, 
    title: 'Digital Horizon', 
    artist: 'Algo Rhythm (SoundHelix)', 
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    duration: '5:44'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(currentTrack.url);
      audioRef.current.volume = volume;
      
      audioRef.current.addEventListener('timeupdate', updateProgress);
      audioRef.current.addEventListener('ended', handleNext);
    }
    
    return () => {
      if (audioRef.current) {
        audioRef.current.removeEventListener('timeupdate', updateProgress);
        audioRef.current.removeEventListener('ended', handleNext);
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []); // Only run once to instantiate

  // Handle track change
  useEffect(() => {
    if (audioRef.current) {
      const wasPlaying = isPlaying;
      audioRef.current.src = currentTrack.url;
      setProgress(0);
      
      if (wasPlaying) {
        audioRef.current.play().catch(e => console.error("Error playing:", e));
      }
    }
  }, [currentTrackIndex]);

  // Handle play/pause toggle
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Autoplay prevented:", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  // Handle volume change
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const updateProgress = () => {
    if (audioRef.current) {
      const duration = audioRef.current.duration;
      const currentTime = audioRef.current.currentTime;
      if (duration > 0) {
        setProgress((currentTime / duration) * 100);
      }
    }
  };

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-5 border border-slate-700/50 shadow-[0_0_25px_rgba(168,85,247,0.15)] flex flex-col md:flex-row items-center gap-6 w-full max-w-4xl mx-auto transition-all">
      
      {/* Vinyl/Disc graphic */}
      <div className="relative shrink-0 flex items-center justify-center">
        <div className={`w-20 h-20 rounded-full border-4 border-slate-800 bg-slate-950 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] ${isPlaying ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
          <div className="w-6 h-6 bg-slate-800 rounded-full border border-slate-700"></div>
          {/* Neon rings */}
          <div className="absolute inset-2 border border-fuchsia-500/30 rounded-full"></div>
          <div className="absolute inset-4 border border-cyan-500/20 rounded-full"></div>
        </div>
        <Radio className="absolute text-purple-400 w-6 h-6 drop-shadow-[0_0_5px_rgba(192,132,252,0.8)] z-10 opacity-70" />
      </div>
      
      {/* Track Info & Progress */}
      <div className="flex-1 w-full flex flex-col">
        <h3 className="text-xl font-bold text-fuchsia-400 line-clamp-1 drop-shadow-[0_0_8px_rgba(232,121,249,0.5)]">
          {currentTrack.title}
        </h3>
        <p className="text-sm text-cyan-400/80 uppercase tracking-widest line-clamp-1 mb-3">
          {currentTrack.artist}
        </p>
        
        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden relative group cursor-pointer" 
             onClick={(e) => {
               if (audioRef.current && !isNaN(audioRef.current.duration)) {
                 const rect = e.currentTarget.getBoundingClientRect();
                 const clickX = e.clientX - rect.left;
                 const newProgress = (clickX / rect.width);
                 audioRef.current.currentTime = newProgress * audioRef.current.duration;
                 setProgress(newProgress * 100);
               }
             }}>
          <div 
            className="h-full bg-gradient-to-r from-fuchsia-500 to-cyan-500 relative transition-all duration-100 ease-linear shadow-[0_0_10px_rgba(232,121,249,0.6)]"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_4px_rgba(255,255,255,0.8)]"></div>
          </div>
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="text-[10px] text-slate-500 font-mono">
            {audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}
          </span>
          <span className="text-[10px] text-slate-500 font-mono">
            {audioRef.current && !isNaN(audioRef.current.duration) ? formatTime(audioRef.current.duration) : currentTrack.duration}
          </span>
        </div>
      </div>
      
      {/* Controls */}
      <div className="flex flex-col items-center gap-3 shrink-0">
        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrev}
            className="text-slate-400 hover:text-cyan-400 transition-colors focus:outline-none"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          
          <button 
            onClick={handlePlayPause}
            className="w-12 h-12 flex items-center justify-center bg-slate-800 hover:bg-slate-700 text-fuchsia-400 border border-fuchsia-500/30 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.2)] hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] transition-all transform hover:scale-105 active:scale-95 focus:outline-none"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-1" />}
          </button>
          
          <button 
            onClick={handleNext}
            className="text-slate-400 hover:text-cyan-400 transition-colors focus:outline-none"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
        
        {/* Volume */}
        <div className="flex items-center gap-2 text-slate-500">
          <button onClick={() => setIsMuted(!isMuted)} className="hover:text-slate-300 transition-colors focus:outline-none">
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={isMuted ? 0 : volume} 
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              if (parseFloat(e.target.value) > 0 && isMuted) setIsMuted(false);
            }}
            className="w-20 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-fuchsia-500"
          />
        </div>
      </div>
    </div>
  );
}
