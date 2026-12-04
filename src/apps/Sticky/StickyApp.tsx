import React, { useState, useRef, useEffect, useCallback } from 'react'
import {
  Pen,
  Highlighter,
  Sliders,
  Eraser,
  Sparkles,
  Trash2,
  Send,
  Heart,
  MapPin,
  User,
  Plus,
  Layers,
  RotateCcw,
  Check,
  Maximize2,
  X
} from 'lucide-react'
import {
  STICKY_PALETTE,
  STICKY_STICKERS,
  STICKY_TOOLS,
  STICKY_PRESETS,
  STICKY_SEED_POSTS,
  STICKY_STRINGS,
  type StickyTool,
  type StickyPost
} from '../../data/sticky'

const STORAGE_KEY = 'portfolio_sticky_notes_v1'

export const StickyApp: React.FC = () => {
  // Navigation / View State
  const [activeTab, setActiveTab] = useState<'canvas' | 'wall'>('canvas')
  
  // Drawing Canvas State
  const [activeTool, setActiveTool] = useState<StickyTool>(STICKY_PRESETS.defaultTool)
  const [selectedColor, setSelectedColor] = useState<string>(STICKY_PRESETS.defaultColor)
  const [paperColor, setPaperColor] = useState<string>(STICKY_PRESETS.defaultStickyBg)
  const [brushSize, setBrushSize] = useState<number>(STICKY_PRESETS.defaultSize)
  const [selectedSticker, setSelectedSticker] = useState<string>(STICKY_STICKERS[0])
  const [showStickerPicker, setShowStickerPicker] = useState<boolean>(false)

  // Note Metadata Form
  const [authorName, setAuthorName] = useState<string>('')
  const [location, setLocation] = useState<string>('')
  const [message, setMessage] = useState<string>('')
  const [isPosting, setIsPosting] = useState<boolean>(false)
  const [postFeedback, setPostFeedback] = useState<string | null>(null)

  // Wall State
  const [posts, setPosts] = useState<StickyPost[]>([])
  const [expandedPost, setExpandedPost] = useState<StickyPost | null>(null)

  // Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const isDrawingRef = useRef<boolean>(false)
  const lastPosRef = useRef<{ x: number; y: number } | null>(null)

  // Load posts from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPosts(parsed)
          return
        }
      }
      // Fallback to seed posts
      setPosts(STICKY_SEED_POSTS)
    } catch {
      setPosts(STICKY_SEED_POSTS)
    }
  }, [])

  // Persist posts to localStorage
  const savePosts = useCallback((newPosts: StickyPost[]) => {
    setPosts(newPosts)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPosts))
    } catch (e) {
      console.warn('Failed to save to localStorage', e)
    }
  }, [])

  // Setup / Clear Canvas
  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }, [])

  // Initialize Canvas dimensions on tab switch or mount
  useEffect(() => {
    if (activeTab !== 'canvas') return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Setup high-DPI scaling
    const dpr = window.devicePixelRatio || 1
    const width = STICKY_PRESETS.canvasWidth
    const height = STICKY_PRESETS.canvasHeight

    canvas.width = width * dpr
    canvas.height = height * dpr
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`

    ctx.scale(dpr, dpr)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
  }, [activeTab])

  // Get Canvas Position
  const getCanvasPos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    }
  }

  // Draw Stroke or Stamp Sticker
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const pos = getCanvasPos(e)
    isDrawingRef.current = true
    lastPosRef.current = pos

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (activeTool === 'stickers') {
      // Stamp sticker at mouse position
      ctx.save()
      ctx.font = `${Math.max(24, brushSize * 4)}px sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(selectedSticker, pos.x, pos.y)
      ctx.restore()
      isDrawingRef.current = false
      return
    }

    if (activeTool === 'tape') {
      // Stamp washi tape strip
      drawTape(ctx, pos.x - 35, pos.y - 10, 70, 20, selectedColor)
      isDrawingRef.current = false
      return
    }

    drawSegment(pos, pos)
  }

  const drawTape = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string
  ) => {
    ctx.save()
    ctx.globalAlpha = 0.65
    ctx.fillStyle = color
    ctx.fillRect(x, y, w, h)

    // Subtle washi tape serrated edges
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'
    ctx.lineWidth = 1
    ctx.strokeRect(x, y, w, h)
    ctx.restore()
  }

  const continueDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return
    const currentPos = getCanvasPos(e)
    if (lastPosRef.current) {
      drawSegment(lastPosRef.current, currentPos)
    }
    lastPosRef.current = currentPos
  }

  const stopDrawing = () => {
    isDrawingRef.current = false
    lastPosRef.current = null
  }

  // Segment drawing logic for each tool
  const drawSegment = (start: { x: number; y: number }, end: { x: number; y: number }) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.save()

    if (activeTool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = brushSize * 3
      ctx.beginPath()
      ctx.moveTo(start.x, start.y)
      ctx.lineTo(end.x, end.y)
      ctx.stroke()
    } else if (activeTool === 'marker') {
      ctx.globalAlpha = 0.38
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = brushSize * 2.8
      ctx.beginPath()
      ctx.moveTo(start.x, start.y)
      ctx.lineTo(end.x, end.y)
      ctx.stroke()
    } else if (activeTool === 'rake') {
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = Math.max(1.5, brushSize * 0.7)
      
      // Calculate perpendicular offset for 3 parallel rake prongs
      const dx = end.x - start.x
      const dy = end.y - start.y
      const len = Math.hypot(dx, dy) || 1
      const nx = -dy / len
      const ny = dx / len
      const spacing = 5 + brushSize * 0.4

      for (let offset = -1; offset <= 1; offset++) {
        const ox = nx * offset * spacing
        const oy = ny * offset * spacing
        ctx.beginPath()
        ctx.moveTo(start.x + ox, start.y + oy)
        ctx.lineTo(end.x + ox, end.y + oy)
        ctx.stroke()
      }
    } else {
      // Standard Pen
      ctx.globalAlpha = 1.0
      ctx.strokeStyle = selectedColor
      ctx.lineWidth = brushSize
      ctx.beginPath()
      ctx.moveTo(start.x, start.y)
      ctx.lineTo(end.x, end.y)
      ctx.stroke()
    }

    ctx.restore()
  }

  // Post / Pin Note to the Wall
  const handlePostNote = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    setIsPosting(true)

    // Capture canvas as high-res PNG
    const dataUrl = canvas.toDataURL('image/png')
    const randomTilt = +(Math.random() * 5 - 2.5).toFixed(1)

    const newPost: StickyPost = {
      id: `note-${Date.now()}`,
      imageData: dataUrl,
      author: authorName.trim() || 'Anonymous Friend',
      location: location.trim() || undefined,
      message: message.trim() || undefined,
      createdAt: new Date().toISOString(),
      color: paperColor,
      rotation: randomTilt,
      likes: 1
    }

    const updated = [newPost, ...posts]
    savePosts(updated)

    // Reset fields
    clearCanvas()
    setMessage('')
    setIsPosting(false)
    setPostFeedback(STICKY_STRINGS.postedSuccess)

    setTimeout(() => {
      setPostFeedback(null)
      setActiveTab('wall')
    }, 900)
  }

  // Like a post
  const handleLikePost = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updated = posts.map(p => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    savePosts(updated)
  }

  // Delete a post
  const handleDeletePost = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    const updated = posts.filter(p => p.id !== id)
    savePosts(updated)
    if (expandedPost?.id === id) setExpandedPost(null)
  }

  return (
    <div className="flex flex-col h-full bg-slate-900/95 text-slate-100 select-none overflow-hidden font-sans">
      {/* App Header & Mode Toggles */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-slate-950/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-amber-400 flex items-center justify-center text-slate-950 text-xs font-bold shadow-sm">
            📌
          </div>
          <span className="text-sm font-semibold tracking-wide text-white">
            {STICKY_STRINGS.appName}
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-slate-300 font-mono">
            {posts.length} {STICKY_STRINGS.wallCount}
          </span>
        </div>

        {/* View Switcher: Create Note vs Wall */}
        <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('canvas')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'canvas'
                ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            {STICKY_STRINGS.canvasTab}
          </button>
          <button
            onClick={() => setActiveTab('wall')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'wall'
                ? 'bg-amber-400 text-slate-950 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            {STICKY_STRINGS.wallTab}
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      {activeTab === 'canvas' ? (
        <div className="flex-1 flex overflow-hidden">
          {/* LEFT TOOLBAR */}
          <div className="w-20 sm:w-24 border-r border-white/10 bg-slate-950/50 p-2.5 flex flex-col items-center gap-2 overflow-y-auto">
            {/* Tool Selection */}
            <div className="flex flex-col gap-1.5 w-full">
              {STICKY_TOOLS.map(tool => {
                const isActive = activeTool === tool.id
                return (
                  <button
                    key={tool.id}
                    onClick={() => {
                      setActiveTool(tool.id)
                      if (tool.id === 'stickers') setShowStickerPicker(true)
                    }}
                    title={`${tool.label} (${tool.shortcut})`}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                      isActive
                        ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40 shadow-sm'
                        : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {tool.id === 'pen' && <Pen className="w-4 h-4 mb-1" />}
                    {tool.id === 'marker' && <Highlighter className="w-4 h-4 mb-1" />}
                    {tool.id === 'rake' && <Sliders className="w-4 h-4 mb-1" />}
                    {tool.id === 'tape' && (
                      <div className="w-4 h-2 bg-current rounded-xs mb-1 opacity-80" />
                    )}
                    {tool.id === 'eraser' && <Eraser className="w-4 h-4 mb-1" />}
                    {tool.id === 'stickers' && <Sparkles className="w-4 h-4 mb-1" />}
                    <span className="text-[10px] font-medium leading-none">{tool.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="w-full h-px bg-white/10 my-1" />

            {/* Stroke Size Slider */}
            <div className="w-full flex flex-col items-center gap-1 px-1">
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">
                Size {brushSize}
              </span>
              <input
                type="range"
                min={STICKY_PRESETS.minSize}
                max={STICKY_PRESETS.maxSize}
                value={brushSize}
                onChange={e => setBrushSize(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
              />
            </div>

            <div className="w-full h-px bg-white/10 my-1" />

            {/* 2-Column Color Palette */}
            <div className="w-full flex flex-col items-center gap-1.5">
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">
                Color
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-black/30 rounded-xl border border-white/5">
                {STICKY_PALETTE.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedColor(c.hex)}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                    className={`w-5 h-5 rounded-md transition-all shadow-xs ${
                      selectedColor === c.hex
                        ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110'
                        : 'opacity-85 hover:opacity-100 hover:scale-105'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* CENTER CANVAS & PAPER VIEW */}
          <div className="flex-1 flex flex-col items-center justify-center p-4 bg-slate-950/80 relative overflow-y-auto">
            {/* Paper Sticky Note Container */}
            <div
              style={{ backgroundColor: paperColor }}
              className="relative rounded-lg shadow-2xl p-4 transition-colors duration-200 border border-black/10 flex flex-col items-center"
            >
              {/* Washi tape pin header on top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-amber-200/80 backdrop-blur-xs border border-white/40 shadow-xs rotate-[-1deg] rounded-xs z-10 pointer-events-none" />

              {/* Drawing Canvas */}
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={continueDrawing}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={continueDrawing}
                onTouchEnd={stopDrawing}
                className="cursor-crosshair rounded touch-none shadow-inner"
              />

              {/* Paper color selector footer inside canvas */}
              <div className="w-full flex items-center justify-between mt-3 pt-2 border-t border-black/10 text-slate-800 text-xs">
                <span className="text-[11px] font-medium opacity-70">Paper:</span>
                <div className="flex items-center gap-1">
                  {STICKY_PALETTE.slice(0, 6).map(p => (
                    <button
                      key={p.id}
                      onClick={() => setPaperColor(p.hex)}
                      style={{ backgroundColor: p.hex }}
                      title={`Paper: ${p.name}`}
                      className={`w-4 h-4 rounded-full border border-black/15 transition-transform ${
                        paperColor === p.hex ? 'scale-125 ring-1 ring-slate-800' : 'hover:scale-110'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Sticker Picker Popover */}
            {showStickerPicker && (
              <div className="mt-3 p-2 bg-slate-900/95 border border-white/15 rounded-xl shadow-xl flex items-center gap-1.5 flex-wrap max-w-sm justify-center z-20">
                <span className="text-[11px] text-slate-400 font-mono mr-1">Stickers:</span>
                {STICKY_STICKERS.map(emoji => (
                  <button
                    key={emoji}
                    onClick={() => {
                      setSelectedSticker(emoji)
                      setActiveTool('stickers')
                      setShowStickerPicker(false)
                    }}
                    className={`w-8 h-8 rounded-lg text-lg flex items-center justify-center transition-transform hover:scale-125 ${
                      selectedSticker === emoji ? 'bg-amber-400/20 ring-1 ring-amber-400' : 'hover:bg-white/10'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
                <button
                  onClick={() => setShowStickerPicker(false)}
                  className="text-slate-400 hover:text-white p-1 ml-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT POSTING & METADATA SIDEBAR */}
          <div className="w-72 border-l border-white/10 bg-slate-950/60 p-4 flex flex-col justify-between overflow-y-auto">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between pb-2 border-b border-white/10">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-mono">
                  Post Details
                </span>
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-1 text-[11px] text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 px-2 py-1 rounded transition-colors"
                  title={STICKY_STRINGS.clearConfirm}
                >
                  <RotateCcw className="w-3 h-3" />
                  {STICKY_STRINGS.clearButton}
                </button>
              </div>

              {/* Author field */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-slate-400 flex items-center gap-1">
                  <User className="w-3 h-3" /> Name
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={e => setAuthorName(e.target.value)}
                  placeholder={STICKY_STRINGS.namePlaceholder}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  maxLength={40}
                />
              </div>

              {/* Location field */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3" /> Location
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder={STICKY_STRINGS.locationPlaceholder}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  maxLength={50}
                />
              </div>

              {/* Message caption field */}
              <div className="flex flex-col gap-1">
                <label className="text-[11px] text-slate-400 flex items-center gap-1">
                  Message / Thought
                </label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  placeholder={STICKY_STRINGS.messagePlaceholder}
                  rows={3}
                  className="w-full bg-slate-900 border border-white/10 rounded-lg p-2.5 text-xs text-white placeholder-slate-500 resize-none focus:outline-none focus:border-amber-400/60"
                  maxLength={180}
                />
                <span className="text-[10px] text-slate-500 text-right">
                  {message.length}/180
                </span>
              </div>
            </div>

            {/* Post button & Status Feedback */}
            <div className="flex flex-col gap-2 pt-3 border-t border-white/10">
              {postFeedback && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5 rounded-lg">
                  <Check className="w-3.5 h-3.5" />
                  {postFeedback}
                </div>
              )}
              <button
                onClick={handlePostNote}
                disabled={isPosting}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-semibold text-xs tracking-wide shadow-md shadow-amber-500/20 transition-all active:scale-[0.98] disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                {STICKY_STRINGS.postButton}
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* WALL VIEW */
        <div className="flex-1 bg-slate-950 p-6 overflow-y-auto">
          {posts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl mb-3">
                🪧
              </div>
              <h3 className="text-base font-semibold text-white mb-1">
                {STICKY_STRINGS.emptyWallTitle}
              </h3>
              <p className="text-xs text-slate-400 max-w-sm mb-4">
                {STICKY_STRINGS.emptyWallSubtitle}
              </p>
              <button
                onClick={() => setActiveTab('canvas')}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-slate-950 text-xs font-semibold hover:bg-amber-300 transition-all shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                Create First Note
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 auto-rows-max pb-8">
              {posts.map(post => (
                <div
                  key={post.id}
                  onClick={() => setExpandedPost(post)}
                  style={{
                    backgroundColor: post.color,
                    transform: `rotate(${post.rotation}deg)`
                  }}
                  className="group relative rounded-lg p-4 shadow-lg hover:shadow-2xl transition-all duration-200 cursor-pointer flex flex-col justify-between border border-black/10 min-h-[220px]"
                >
                  {/* Decorative Washi Tape Pin on top */}
                  <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 bg-white/70 backdrop-blur-xs border border-black/10 rounded-xs shadow-xs" />

                  {/* Canvas Drawing Image (if present) or text card */}
                  {post.imageData ? (
                    <div className="w-full flex-1 flex items-center justify-center overflow-hidden my-2">
                      <img
                        src={post.imageData}
                        alt={`Doodle by ${post.author}`}
                        className="max-h-36 max-w-full object-contain pointer-events-none rounded"
                      />
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center p-2 text-slate-800 text-center italic text-xs leading-relaxed">
                      "{post.message}"
                    </div>
                  )}

                  {/* Caption & Metadata */}
                  <div className="mt-2 pt-2 border-t border-black/10 text-slate-800 text-[11px] flex flex-col gap-1">
                    {post.message && post.imageData && (
                      <p className="text-slate-900 font-medium line-clamp-2 text-xs italic">
                        "{post.message}"
                      </p>
                    )}
                    <div className="flex items-center justify-between font-semibold">
                      <span className="truncate max-w-[120px]">{post.author}</span>
                      {post.location && (
                        <span className="text-[10px] text-slate-700 flex items-center gap-0.5 truncate max-w-[100px]">
                          <MapPin className="w-2.5 h-2.5" />
                          {post.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Bar: Likes & Delete */}
                  <div className="flex items-center justify-between mt-2 pt-1 border-t border-black/5 text-slate-700 text-[10px]">
                    <button
                      onClick={e => handleLikePost(post.id, e)}
                      className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/5 hover:bg-black/10 transition-colors font-medium"
                    >
                      <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                      {post.likes}
                    </button>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={e => handleDeletePost(post.id, e)}
                        className="p-1 hover:text-rose-600 transition-colors"
                        title="Delete note"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => setExpandedPost(post)}
                        className="p-1 hover:text-slate-950 transition-colors"
                        title="Expand note"
                      >
                        <Maximize2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* EXPANDED NOTE MODAL */}
      {expandedPost && (
        <div
          onClick={() => setExpandedPost(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{ backgroundColor: expandedPost.color }}
            className="relative rounded-2xl p-6 shadow-2xl max-w-lg w-full text-slate-900 border border-black/15 flex flex-col"
          >
            <button
              onClick={() => setExpandedPost(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/10 hover:bg-black/20 text-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Tape Pin on top */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-6 bg-white/80 border border-black/10 rounded-xs shadow-xs" />

            {/* Canvas Image */}
            {expandedPost.imageData && (
              <div className="w-full flex items-center justify-center py-4 bg-black/5 rounded-xl border border-black/10 mb-4">
                <img
                  src={expandedPost.imageData}
                  alt={`Doodle by ${expandedPost.author}`}
                  className="max-h-72 object-contain rounded"
                />
              </div>
            )}

            {/* Message & Author Info */}
            {expandedPost.message && (
              <p className="text-sm italic text-slate-900 mb-3 bg-black/5 p-3 rounded-lg border border-black/10">
                "{expandedPost.message}"
              </p>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-black/15 text-xs font-semibold">
              <div className="flex flex-col">
                <span className="text-sm">{expandedPost.author}</span>
                {expandedPost.location && (
                  <span className="text-slate-700 flex items-center gap-1 font-normal text-xs">
                    <MapPin className="w-3 h-3" />
                    {expandedPost.location}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={e => handleLikePost(expandedPost.id, e)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/10 hover:bg-black/15 transition-all text-xs font-bold"
                >
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  {expandedPost.likes}
                </button>
                <button
                  onClick={e => handleDeletePost(expandedPost.id, e)}
                  className="p-1.5 text-rose-700 hover:text-rose-900 transition-colors"
                  title="Delete note"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
