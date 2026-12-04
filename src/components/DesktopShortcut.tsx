import React, { useState } from 'react'
import {
  Folder,
  LayoutGrid,
  Terminal,
  FileSpreadsheet,
  Mail,
  FileText
} from 'lucide-react'
import { useOS } from '../context/OSContext'
import { appsConfig } from '../data/system'

const iconMap: Record<string, React.ElementType> = {
  Folder,
  LayoutGrid,
  Terminal,
  FileSpreadsheet,
  Mail,
  FileText
}

export const DesktopShortcuts: React.FC = () => {
  const { openWindow, focusWindow, windows } = useOS()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const handleOpen = (id: string) => {
    const win = windows[id]
    if (win && win.isOpen) {
      focusWindow(id)
    } else {
      openWindow(id)
    }
  }

  const desktopApps = appsConfig.filter(app => app.showOnDesktop)

  return (
    <div
      className="absolute top-12 left-4 flex flex-col gap-4 z-10 select-none p-2"
      onClick={() => setSelectedId(null)}
    >
      {desktopApps.map(app => {
        const Icon = iconMap[app.icon] || Folder
        const isSelected = selectedId === app.id

        return (
          <div
            key={app.id}
            tabIndex={0}
            role="button"
            aria-label={`${app.name} desktop shortcut`}
            onClick={e => {
              e.stopPropagation()
              setSelectedId(app.id)
            }}
            onDoubleClick={e => {
              e.stopPropagation()
              handleOpen(app.id)
            }}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                handleOpen(app.id)
              }
            }}
            className={`w-24 p-2 rounded-xl flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-150 focus:outline-none ${
              isSelected
                ? 'bg-blue-600/30 border border-blue-400/50 shadow-sm backdrop-blur-sm'
                : 'hover:bg-white/10 dark:hover:bg-white/5 border border-transparent'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-white/70 dark:bg-slate-800/70 p-2.5 shadow-md border border-white/40 dark:border-white/15 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Icon className="w-full h-full text-slate-800 dark:text-slate-100" />
            </div>
            <span
              className={`mt-1.5 text-xs font-medium tracking-tight px-1.5 py-0.5 rounded ${
                isSelected
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-900 dark:text-slate-100 drop-shadow-sm'
              }`}
            >
              {app.name}
            </span>
          </div>
        )
      })}
    </div>
  )
}
