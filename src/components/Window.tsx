import React, { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FolderOpen, X, ChevronLeft } from 'lucide-react'
import { useOS } from '../context/OSContext'
import { useIsMobile } from '../hooks/useIsMobile'

export interface WindowProps {
  id: string
  title: string
  children?: React.ReactNode
  minWidth?: number
  minHeight?: number
  defaultWidth?: number
  defaultHeight?: number
  className?: string
  contentClassName?: string
  hideTitle?: boolean
}

export const Window: React.FC<WindowProps> = ({
  id,
  title,
  children,
  minWidth = 360,
  minHeight = 260,
  defaultWidth,
  defaultHeight,
  className = '',
  contentClassName = '',
  hideTitle = false
}) => {
  const isMobile = useIsMobile(768)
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
  const isOpen = win && win.isOpen && !win.isMinimized
  const isActive = activeWindowId === id
  const [isHoveringControls, setIsHoveringControls] = useState(false)
  const isDraggingRef = useRef(false)
  const dragStartPosRef = useRef({ x: 0, y: 0 })
  const initialWindowPosRef = useRef({ x: 0, y: 0 })

  const handleMouseDown = () => {
    if (!isActive) {
      focusWindow(id)
    }
  }

  // Handle dragging strictly by the macOS title bar
  const onTitleBarMouseDown = (e: React.MouseEvent) => {
    if (isMobile || win?.isMaximized) return
    focusWindow(id)
    isDraggingRef.current = true
    dragStartPosRef.current = { x: e.clientX, y: e.clientY }
    initialWindowPosRef.current = { ...(win?.position || { x: 100, y: 70 }) }

    const onMouseMove = (moveEvent: MouseEvent) => {
      if (!isDraggingRef.current) return
      const dx = moveEvent.clientX - dragStartPosRef.current.x
      const dy = moveEvent.clientY - dragStartPosRef.current.y

      const currentW = win?.size?.width || defaultWidth || 640
      const newX = Math.max(0, Math.min(window.innerWidth - Math.min(currentW, 160), initialWindowPosRef.current.x + dx))
      const newY = Math.max(34, Math.min(window.innerHeight - 80, initialWindowPosRef.current.y + dy))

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

  const windowStyle: React.CSSProperties = isMobile
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100dvh',
        zIndex: Math.max(50, (win?.zIndex || 40)),
        borderRadius: 0
      }
    : win?.isMaximized
    ? {
        position: 'fixed',
        top: 36,
        left: 0,
        right: 0,
        bottom: 84,
        width: '100vw',
        height: 'calc(100vh - 120px)',
        zIndex: Math.max(35, (win?.zIndex || 30) + 10)
      }
    : {
        position: 'fixed',
        top: win?.position?.y ?? 80,
        left: win?.position?.x ?? 120,
        width: win?.size?.width || defaultWidth || 640,
        height: win?.size?.height || defaultHeight || 480,
        minWidth,
        minHeight,
        zIndex: isActive ? Math.max(35, (win?.zIndex || 30) + 5) : (win?.zIndex || 30)
      }

  const springTransition = prefersReducedMotionState
    ? { duration: 0.1 }
    : { type: 'spring' as const, damping: 25, stiffness: 330, mass: 0.85 }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          key={id}
          role="dialog"
          aria-label={title}
          aria-modal="false"
          style={windowStyle}
          onMouseDown={handleMouseDown}
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 18 }}
          transition={springTransition}
          className={`flex flex-col rounded-2xl overflow-hidden glass-panel select-text transition-shadow duration-200 ${
            isActive
              ? 'shadow-2xl ring-1 ring-white/60 dark:ring-white/20 ring-inset brightness-100'
              : 'shadow-lg opacity-95 brightness-95 ring-1 ring-white/25 ring-inset'
          } ${className}`}
        >
          {/* macOS Title Bar */}
          <div
            onMouseDown={onTitleBarMouseDown}
            onDoubleClick={() => maximizeWindow(id)}
            className="h-10 px-4 flex items-center justify-between select-none border-b border-white/20 bg-white/40 dark:bg-black/30 cursor-grab active:cursor-grabbing backdrop-blur-md relative shrink-0"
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
                title="Close (Esc)"
                className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] flex items-center justify-center text-[8px] font-bold text-black/75 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-red-400 cursor-pointer"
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
                title="Minimize"
                className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] flex items-center justify-center text-[8px] font-bold text-black/75 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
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
                title="Maximize / Restore"
                className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] flex items-center justify-center text-[7px] font-bold text-black/75 hover:opacity-100 transition-opacity focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
              >
                {isHoveringControls && <span className="leading-none select-none">＋</span>}
              </button>
            </div>

            {/* Centered Window Title */}
            {!hideTitle && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-20">
                <h2 className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate tracking-tight">
                  {title}
                </h2>
              </div>
            )}

            {/* Right Side: Done button on mobile or spacer on desktop */}
            {isMobile ? (
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation()
                  closeWindow(id)
                }}
                className="z-10 flex items-center gap-0.5 px-2.5 py-0.5 rounded-full bg-slate-900/60 dark:bg-white/10 hover:bg-slate-900 text-white text-[11px] font-semibold border border-white/20 active:scale-95 cursor-pointer shadow-sm"
                aria-label={`Close ${title}`}
              >
                <ChevronLeft className="w-3 h-3" />
                <span>Done</span>
              </button>
            ) : (
              <div className="w-14" />
            )}
          </div>

          {/* Window Interior Content */}
          <div className={`flex-1 overflow-auto relative flex flex-col ${contentClassName}`}>
            {children ? (
              children
            ) : (
              /* Default Empty Window View with Title (Requirement: each desktop icon opens an empty window with its title) */
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-white/45 dark:bg-slate-900/40 backdrop-blur-xl space-y-4 select-none">
                <div className="w-16 h-16 rounded-2xl bg-white/70 dark:bg-black/30 border border-white/40 flex items-center justify-center shadow-lg text-blue-600 dark:text-blue-400">
                  <FolderOpen className="w-8 h-8" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    This window is ready for content. You can drag it by the title bar, resize, or close it.
                  </p>
                </div>
                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => closeWindow(id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/10 dark:bg-white/10 hover:bg-slate-900/20 text-xs font-semibold text-slate-800 dark:text-white transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Close Window</span>
                  </button>
                  <span className="text-[11px] font-mono text-slate-500">
                    or press <kbd className="px-1.5 py-0.5 rounded bg-white/80 dark:bg-slate-800 border border-black/10 text-slate-700 dark:text-slate-200 shadow-2xs font-mono text-[10px]">Esc</kbd>
                  </span>
                </div>
              </div>
            )}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}
