import React from 'react'
import { Apple, X } from 'lucide-react'
import { useOS } from '../context/OSContext'
import { systemSpecs } from '../data/system'

export const AboutMacModal: React.FC = () => {
  const { isAboutMacOpen, setIsAboutMacOpen } = useOS()

  if (!isAboutMacOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm select-none"
      onClick={() => setIsAboutMacOpen(false)}
    >
      <div
        role="dialog"
        aria-label="About This Mac"
        aria-modal="true"
        onClick={e => e.stopPropagation()}
        className="w-96 rounded-2xl glass-panel p-6 shadow-2xl border border-white/40 dark:border-white/10 relative text-center animate-in fade-in zoom-in-95 duration-150"
      >
        <button
          type="button"
          onClick={() => setIsAboutMacOpen(false)}
          aria-label="Close About This Mac"
          className="absolute top-3 right-3 w-6 h-6 rounded-full bg-black/10 dark:bg-white/10 flex items-center justify-center hover:bg-black/20 dark:hover:bg-white/20 transition-colors"
        >
          <X className="w-3.5 h-3.5 text-slate-700 dark:text-slate-300" />
        </button>

        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 mx-auto flex items-center justify-center shadow-lg mb-4 text-white">
          <Apple className="w-10 h-10 fill-current" />
        </div>

        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          {systemSpecs.osName}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          {systemSpecs.osVersion}
        </p>

        <div className="space-y-2 text-xs text-left bg-white/40 dark:bg-black/30 p-3.5 rounded-xl border border-white/20">
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Developer</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {systemSpecs.developer}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Processor</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {systemSpecs.chip}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Memory</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {systemSpecs.memory}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Display</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {systemSpecs.display}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500 dark:text-slate-400">Storage</span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {systemSpecs.storage}
            </span>
          </div>
        </div>

        <div className="mt-5 text-[11px] text-slate-400">
          Designed with ❤️ in San Francisco, California
        </div>
      </div>
    </div>
  )
}
