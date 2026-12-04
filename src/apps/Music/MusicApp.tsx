import React, { useState, useEffect } from 'react'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward
} from 'lucide-react'
import { musicData } from '../../data/music'
import { useOS } from '../../context/OSContext'

export const MusicApp: React.FC = () => {
  const { prefersReducedMotionState } = useOS()
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [progress, setProgress] = useState(25) // percentage

  const currentTrack = musicData.songs[currentTrackIndex] || musicData.songs[0]

  // Simulate playback timer
  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [isPlaying])

  const handleNext = () => {
    setCurrentTrackIndex(prev => (prev + 1) % musicData.songs.length)
    setProgress(0)
  }

  const handlePrev = () => {
    setCurrentTrackIndex(prev => (prev - 1 + musicData.songs.length) % musicData.songs.length)
    setProgress(0)
  }

  return (
    <div className="flex flex-col h-full w-full overflow-hidden select-text text-slate-800 dark:text-slate-100">
      {/* Top Now Playing Hero */}
      <div className="p-6 bg-gradient-to-b from-white/30 to-transparent dark:from-black/30 flex items-center gap-6 border-b border-white/15">
        {/* Album Art with Vinyl Glow */}
        <div className="relative group shrink-0">
          <img
            src={currentTrack.cover}
            alt={currentTrack.title}
            width={128}
            height={128}
            loading="lazy"
            decoding="async"
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl shadow-xl object-cover border border-white/30 transition-transform duration-500 ${
              isPlaying && !prefersReducedMotionState ? 'scale-105' : 'scale-100'
            }`}
          />
          {isPlaying && (
            <div className="absolute inset-0 rounded-2xl ring-2 ring-blue-500/50 pointer-events-none" />
          )}
        </div>

        {/* Track Info & Visualizer */}
        <div className="flex-1 min-w-0 space-y-2">
          <div className="text-[10px] font-mono-label text-blue-600 dark:text-blue-400">
            NOW PLAYING
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
            {currentTrack.title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
            {currentTrack.artist} &bull; {currentTrack.album}
          </p>

          {/* Sound Visualizer Bars */}
          <div className="flex items-end gap-1 h-6 pt-1">
            {[40, 75, 25, 90, 60, 100, 45, 80, 30, 95, 70, 50].map((h, i) => (
              <div
                key={i}
                className="w-1 rounded-full bg-blue-600 dark:bg-blue-400 transition-all duration-300"
                style={{
                  height: isPlaying ? `${Math.max(15, (h * (i % 2 === 0 ? 0.9 : 1.1)) % 100)}%` : '15%',
                  opacity: isPlaying ? 0.9 : 0.3
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scrubber & Controls */}
      <div className="p-4 px-6 border-b border-white/15 bg-white/10 dark:bg-black/10 space-y-2">
        {/* Progress Bar */}
        <div className="space-y-1">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={e => setProgress(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-300 dark:bg-slate-700 rounded-lg cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-[10px] font-mono text-slate-500">
            <span>0:{progress < 10 ? `0${progress}` : progress}</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-center gap-6 pt-1">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous Track"
            className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button
            type="button"
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next Track"
            className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300 transition-colors"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
      </div>

      {/* Playlist Tracks List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <div className="text-[10px] font-mono-label text-slate-400 mb-2 px-2">
          PLAYLIST &bull; {musicData.playlistName.toUpperCase()}
        </div>
        {musicData.songs.map((song, idx) => {
          const isSelected = idx === currentTrackIndex
          return (
            <button
              key={song.id}
              type="button"
              onClick={() => {
                setCurrentTrackIndex(idx)
                setIsPlaying(true)
                setProgress(0)
              }}
              className={`w-full flex items-center justify-between p-2.5 rounded-xl text-left transition-colors ${
                isSelected
                  ? 'bg-blue-600/15 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/30'
                  : 'hover:bg-white/30 dark:hover:bg-white/5 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono w-4 text-slate-400">{idx + 1}</span>
                <img src={song.cover} alt="" width={32} height={32} loading="lazy" decoding="async" className="w-8 h-8 rounded-lg object-cover" />
                <div className="min-w-0">
                  <div className="text-xs truncate">{song.title}</div>
                  <div className="text-[10px] text-slate-500 truncate">{song.artist}</div>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-400">{song.duration}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
