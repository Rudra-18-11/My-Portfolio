import React, { useState, useEffect, useCallback } from 'react'
import {
  Camera,
  MapPin,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Minimize2
} from 'lucide-react'
import { photographyData } from '../../data/photography'
import { useOS } from '../../context/OSContext'

export const PhotographyApp: React.FC = () => {
  const { playSound } = useOS()
  const [activeCity, setActiveCity] = useState<string>('All')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [isZoomed, setIsZoomed] = useState(false)

  const cities = ['All', 'Tokyo', 'San Francisco', 'Kyoto', 'Berlin', 'Reykjavik', 'New York']

  const filteredPhotos = activeCity === 'All'
    ? photographyData
    : photographyData.filter(p => p.city === activeCity)

  const openLightbox = (index: number) => {
    playSound('open')
    setLightboxIndex(index)
    setIsZoomed(false)
  }

  const closeLightbox = useCallback(() => {
    playSound('close')
    setLightboxIndex(null)
    setIsZoomed(false)
  }, [playSound])

  const nextPhoto = useCallback(() => {
    if (lightboxIndex === null) return
    playSound('click')
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
    setIsZoomed(false)
  }, [lightboxIndex, filteredPhotos.length, playSound])

  const prevPhoto = useCallback(() => {
    if (lightboxIndex === null) return
    playSound('click')
    setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length)
    setIsZoomed(false)
  }, [lightboxIndex, filteredPhotos.length, playSound])

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return
      if (e.key === 'ArrowRight') nextPhoto()
      if (e.key === 'ArrowLeft') prevPhoto()
      if (e.key === 'Escape') closeLightbox()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxIndex, nextPhoto, prevPhoto, closeLightbox])

  const currentPhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden select-text text-slate-800 dark:text-slate-100 bg-white/45 dark:bg-slate-900/40 backdrop-blur-md">
      {/* Top Filter Bar */}
      <div className="h-12 shrink-0 border-b border-white/20 dark:border-white/10 px-6 flex items-center justify-between bg-white/30 dark:bg-black/20 backdrop-blur-md select-none">
        {/* City Filter Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto">
          {cities.map(city => (
            <button
              key={city}
              type="button"
              onClick={() => {
                playSound('click')
                setActiveCity(city)
              }}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeCity === city
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white/50 dark:bg-white/10 text-slate-700 dark:text-slate-300 hover:bg-white/80'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden sm:flex items-center gap-1.5">
          <Camera className="w-3.5 h-3.5" />
          <span>{filteredPhotos.length} FRAMES</span>
        </div>
      </div>

      {/* Photography Grid */}
      <div className="flex-1 overflow-y-auto p-6 sm:p-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div
              key={photo.id}
              onClick={() => openLightbox(index)}
              className="group cursor-pointer rounded-2xl overflow-hidden glass-panel border border-white/30 dark:border-white/10 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Photo Image Frame */}
              <div className="relative overflow-hidden aspect-4/3 bg-slate-900">
                <img
                  src={photo.image}
                  alt={photo.title}
                  width={400}
                  height={300}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end text-white">
                  <div className="text-xs font-mono text-white/80 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-red-400" />
                    <span>{photo.location}</span>
                  </div>
                  <div className="text-[10px] font-mono text-white/60 mt-0.5">
                    {photo.settings}
                  </div>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-3.5 bg-white/40 dark:bg-black/20 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                    {photo.title}
                  </h4>
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {photo.city} &bull; {photo.year}
                  </span>
                </div>
                <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 uppercase font-semibold">
                  View &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          LIGHTBOX MODAL (Required by specification)
         ========================================================================= */}
      {currentPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex flex-col justify-between p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Lightbox Top Header Bar */}
          <div
            className="flex items-center justify-between text-white z-10"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center space-x-3">
              <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/10 text-white/90">
                {lightboxIndex! + 1} / {filteredPhotos.length}
              </span>
              <h3 className="text-sm font-bold tracking-tight text-white hidden sm:block">
                {currentPhoto.title}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setIsZoomed(!isZoomed)}
                aria-label={isZoomed ? "Zoom out" : "Zoom in"}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                {isZoomed ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close Lightbox"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Lightbox Center Image Stage */}
          <div
            className="flex-1 flex items-center justify-center relative p-2 my-2 overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Previous Button */}
            <button
              type="button"
              onClick={prevPhoto}
              aria-label="Previous photo"
              className="absolute left-2 sm:left-6 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all z-20 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Main Stage Image */}
            <div
              className={`max-w-4xl max-h-[72vh] rounded-2xl overflow-hidden shadow-2xl border border-white/15 transition-transform duration-300 ${
                isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'
              }`}
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={currentPhoto.image}
                alt={currentPhoto.title}
                loading="eager"
                decoding="async"
                className="w-full h-full object-contain max-h-[72vh]"
              />
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={nextPhoto}
              aria-label="Next photo"
              className="absolute right-2 sm:right-6 p-3 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-all z-20 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Bottom EXIF & Narrative Strip */}
          <div
            className="max-w-3xl mx-auto w-full bg-white/10 backdrop-blur-md rounded-2xl p-4 text-white/90 border border-white/10 z-10"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-2 mb-2">
              <div className="flex items-center gap-2 text-xs">
                <MapPin className="w-3.5 h-3.5 text-red-400" />
                <span className="font-semibold text-white">{currentPhoto.location}, {currentPhoto.city}</span>
                <span className="text-white/40">&bull;</span>
                <span className="text-white/70 font-mono">{currentPhoto.year}</span>
              </div>
              <div className="text-[11px] font-mono text-white/80">
                {currentPhoto.camera} &bull; {currentPhoto.lens} &bull; {currentPhoto.settings}
              </div>
            </div>
            <p className="text-xs text-white/80 leading-relaxed italic">
              "{currentPhoto.story}"
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
