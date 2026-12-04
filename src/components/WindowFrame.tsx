import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useOS } from '../context/OSContext'

interface WindowFrameProps {
  id: string
  title: string
  children: React.ReactNode
  minWidth?: number
  minHeight?: number
}

export const WindowFrame: React.FC<WindowFrameProps> = ({
  id,
  title,
  children,
  minWidth = 500,
  minHeight = 350
}) => {
  const {
    windows,
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    updateWindowPosition,
    prefersReducedMotionState
  } = useOS()

  const win = windows[id]
  const isActive = activeWindowId === id
  const [isHoveringControls, setIsHoveringControls] = useState(false)
  const isDraggingRef = useRef(false)
  const dragStartPosRef = useRef({ x: 0, y: 0 })
  const initialWindowPosRef = useRef({ x: 0, y: 0 })

  if (!win || !win.isOpen || win.isMinimized) {
    return null
  }

  const handleMouseDown = () => {
    if (!isActive) {
      focusWindow(id)
    }
  }

  // Handle drag on the titlebar
  const onTitleBarMouseDown = (e: React.MouseEvent) => {
    if (win.isMaximized) return
    focusWindow(id)
    isDraggingRef.current = true
    dragStartPosRef.current = { x: e.clientX, y: e.clientY }
    initialWindowPosRef.current = { ...win.position }

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current) return
      const dx = moveEvent.clientX - dragStartPosRef.current.x
      const dy = moveEvent.clientY - dragStartPosRef.current.y

      const newX = Math.max(0, Math.min(window.innerWidth - 120, initialWindowPosRef.current.x + dx))
      const newY = Math.max(30, Math.min(window.innerHeight - 80, initialWindowPosRef.current.y + dy))

      updateWindowPosition(id, { x: newX, y: newY })
    }

    const onMouseUp = () => {
      isDraggingRef.current = false
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
  }

  const windowStyle: React.CSSProperties = win.isMaximized
    ? {
        position: 'fixed',
        top: 32,
        left: 0,
        right: 0,
        bottom: 84,
        width: '100vw',
        height: 'calc(100vh - 116px)',
        zIndex: win.zIndex
      }
    : {
        position: 'absolute',
        top: win.position.y,
        left: win.position.x,
        width: win.size.width,
        height: win.size.height,
        minWidth,
        minHeight,
        zIndex: win.zIndex
      }

  const motionProps = prefersReducedMotionState
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : {
        initial: { opacity: 0, scale: 0.94, y: 15 },
        animate: { opacity: 1, scale: 1, y: 0 },
        exit: { opacity: 0, scale: 0.9, y: 25 },
        transition: { type: 'spring' as const, damping: 26, stiffness: 320 }
      }

  return (
    <AnimatePresence>
      <motion.section
        {...motionProps}
        style={windowStyle}
        onMouseDown={handleMouseDown}
        role="dialog"
        aria-label={title}
        aria-modal="false"
        className={`flex flex-col rounded-2xl overflow-hidden glass-panel transition-shadow duration-300 ${
          isActive
            ? 'shadow-2xl ring-1 ring-white/40 ring-inset'
            : 'shadow-lg opacity-95 brightness-98 ring-1 ring-white/20 ring-inset'
        }`}
      >
        {/* macOS Title Bar */}
        <div
          onMouseDown={onTitleBarMouseDown}
          onDoubleClick={() => maximizeWindow(id)}
          className="h-10 px-4 flex items-center justify-between select-none border-b border-white/20 bg-white/25 dark:bg-black/20 cursor-grab active:cursor-grabbing backdrop-blur-md relative"
        >
          {/* Traffic Light Window Controls */}
          <div
            className="flex items-center space-x-2 z-10"
            onMouseEnter={() => setIsHoveringControls(true)}
            onMouseLeave={() => setIsHoveringControls(false)}
          >
            {/* Close Button (Red) */}
            <button
              type="button"
              onClick={e => {
                e.stopPropagation()
                closeWindow(id)
              }}
              aria-label={`Close ${title}`}
              className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] flex items-center justify-center text-[8px] font-bold text-black/70 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-red-400"
            >
              {isHoveringControls && <span className="leading-none select-none">✕</span>}
            </button>

            {/* Minimize Button (Yellow) */}
            <button
              type="button"
              onClick={e => {
                e.stopPropagation()
                minimizeWindow(id)
              }}
              aria-label={`Minimize ${title}`}
              className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] flex items-center justify-center text-[8px] font-bold text-black/70 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              {isHoveringControls && <span className="leading-none select-none">–</span>}
            </button>

            {/* Maximize Button (Green) */}
            <button
              type="button"
              onClick={e => {
                e.stopPropagation()
                maximizeWindow(id)
              }}
              aria-label={`Maximize ${title}`}
              className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] flex items-center justify-center text-[7px] font-bold text-black/70 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-emerald-400"
            >
              {isHoveringControls && <span className="leading-none select-none">＋</span>}
            </button>
          </div>

          {/* Centered Window Title */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-20">
            <h2 className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate tracking-tight">
              {title}
            </h2>
          </div>

          {/* Right Spacer for balance */}
          <div className="w-14" />
        </div>

        {/* Window Content Container */}
        <div className="flex-1 overflow-auto bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl relative flex flex-col">
          {children}
        </div>
      </motion.section>
    </AnimatePresence>
  )
}
