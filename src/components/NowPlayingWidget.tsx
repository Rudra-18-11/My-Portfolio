import React, { useState } from 'react'
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  MoreHorizontal
} from 'lucide-react'
import { nowPlayingData, type NowPlayingTrack } from '../data/widgets'
import { useOS } from '../context/OSContext'

// Custom Spotify brand icon
const SpotifyLogo: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="#1db954"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.508 17.308c-.217.355-.678.47-1.033.253-2.833-1.731-6.4-2.122-10.6-1.163-.404.092-.806-.164-.898-.568-.092-.404.164-.806.568-.898 4.6-.968 8.533-.532 11.71 1.408.355.217.47.678.253 1.033zm1.472-3.272c-.273.444-.855.588-1.299.315-3.242-1.992-8.183-2.568-12.018-1.403-.497.151-1.026-.134-1.177-.631-.151-.497.134-1.026.631-1.177 4.385-1.332 9.827-.692 13.548 1.597.444.273.588.855.315 1.299zm.126-3.41c-3.888-2.309-10.301-2.522-14.02-1.393-.596.181-1.23-.157-1.411-.753-.181-.596.157-1.23.753-1.411 4.28-1.299 11.359-1.053 15.823 1.597.536.318.712 1.011.394 1.547-.318.536-1.011.712-1.547.394z" />
  </svg>
)

export const NowPlayingWidget: React.FC = () => {
  const { playSound } = useOS()
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeTrackId, setActiveTrackId] = useState<string>(nowPlayingData.tracks[0].id)

  const activeTrack = nowPlayingData.tracks.find(t => t.id === activeTrackId) || nowPlayingData.tracks[0]

  const togglePlay = () => {
    playSound('click')
    setIsPlaying(prev => !prev)
  }

  const handleNext = () => {
    playSound('click')
    const currentIndex = nowPlayingData.tracks.findIndex(t => t.id === activeTrackId)
    const nextIndex = (currentIndex + 1) % nowPlayingData.tracks.length
    setActiveTrackId(nowPlayingData.tracks[nextIndex].id)
  }

  const handlePrev = () => {
    playSound('click')
    const currentIndex = nowPlayingData.tracks.findIndex(t => t.id === activeTrackId)
    const prevIndex = (currentIndex - 1 + nowPlayingData.tracks.length) % nowPlayingData.tracks.length
    setActiveTrackId(nowPlayingData.tracks[prevIndex].id)
  }

  const handleSelectTrack = (track: NowPlayingTrack) => {
    playSound('click')
    setActiveTrackId(track.id)
    setIsPlaying(true)
  }

  return (
    <div
      role="region"
      aria-label="Now Playing Music Player"
      className="p-4 rounded-2xl glass-panel-subtle shadow-sm select-none space-y-3"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-mono tracking-widest text-slate-800 dark:text-slate-200 font-bold uppercase">
          {nowPlayingData.title}
        </span>
        <a
          href={nowPlayingData.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open on Spotify"
          className="hover:scale-110 transition-transform"
        >
          <SpotifyLogo className="w-4 h-4" />
        </a>
      </div>

      {/* Main Track Row: Album Cover + Tracklist */}
      <div className="flex gap-3 items-stretch">
        {/* Album Art */}
        <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-xl overflow-hidden shrink-0 shadow-md border border-white/30 group">
          <img
            src={nowPlayingData.coverArt}
            alt="Album Artwork"
            width={88}
            height={88}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          {/* Subtle pulse glow if playing */}
          {isPlaying && (
            <div className="absolute inset-0 bg-blue-500/10 animate-pulse pointer-events-none" />
          )}
        </div>

        {/* Tracklist matching screenshot */}
        <div className="flex-1 min-w-0 flex flex-col justify-between text-xs space-y-0.5">
          {nowPlayingData.tracks.map((track, index) => {
            const isSelected = track.id === activeTrackId

            return (
              <button
                key={track.id}
                type="button"
                onClick={() => handleSelectTrack(track)}
                className={`w-full flex items-center justify-between text-left px-2 py-0.5 rounded-md transition-colors cursor-pointer text-xs ${
                  isSelected
                    ? 'bg-black/15 dark:bg-white/20 font-bold text-slate-950 dark:text-white'
                    : 'text-slate-800 dark:text-slate-200 font-medium hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <div className="flex items-center space-x-1.5 truncate">
                  <span className="font-mono text-xs text-slate-700 dark:text-slate-300 w-3.5 shrink-0 font-bold">
                    {index + 1}
                  </span>
                  <span className="truncate">{track.title}</span>
                  <span className="text-slate-500 dark:text-slate-400 font-light">&bull;</span>
                  <span className="text-slate-700 dark:text-slate-300 text-xs truncate font-medium">{track.artist}</span>
                </div>

                {isSelected && isPlaying && (
                  <div className="flex items-center space-x-0.5 shrink-0 ml-1">
                    <span className="w-0.5 h-2.5 bg-emerald-500 animate-pulse" />
                    <span className="w-0.5 h-3.5 bg-emerald-500 animate-pulse delay-75" />
                    <span className="w-0.5 h-2 bg-emerald-500 animate-pulse delay-150" />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Subtitle / Playlist Info */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-800 dark:text-slate-200 tracking-tight">
        <span>{nowPlayingData.playlistTitle}</span>
        {isPlaying && (
          <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
            {activeTrack.title}
          </span>
        )}
      </div>

      {/* Controls Row */}
      <div className="flex items-center justify-between pt-1">
        {/* Preview Button */}
        <button
          type="button"
          onClick={togglePlay}
          className={`px-3 py-1 rounded-full text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer ${
            isPlaying
              ? 'bg-emerald-600 text-white'
              : 'bg-black/10 dark:bg-white/10 hover:bg-black/15 dark:hover:bg-white/20 text-slate-800 dark:text-slate-200'
          }`}
        >
          Preview
        </button>

        {/* Media Control Icons */}
        <div className="flex items-center space-x-3 text-slate-800 dark:text-slate-200">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous track"
            className="hover:scale-115 active:scale-95 transition-transform"
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="w-7 h-7 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-xs"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next track"
            className="hover:scale-115 active:scale-95 transition-transform"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            aria-label="More options"
            className="hover:scale-115 transition-transform text-slate-400"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Open in Spotify link matching screenshot */}
      <div className="pt-0.5">
        <a
          href={nowPlayingData.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors"
        >
          <span>open in spotify &rarr;</span>
        </a>
      </div>
    </div>
  )
}
