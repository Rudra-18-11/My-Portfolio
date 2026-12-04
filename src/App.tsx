import React from 'react'
import { AnimatePresence } from 'framer-motion'
import { OSProvider, useOS } from './context/OSContext'
import { Wallpaper } from './components/Wallpaper'
import { DesktopLayout } from './components/DesktopLayout'
import { LockScreen } from './components/LockScreen'

export const AppContent: React.FC = () => {
  const { isLocked } = useOS()

  return (
    <div className="relative w-screen h-[100dvh] overflow-x-hidden overflow-y-auto md:overflow-hidden select-none">
      {/* Persistent sky-blue gradient wallpaper with grain */}
      <Wallpaper />

      {/* Desktop view with stagger animation after unlock */}
      {!isLocked && <DesktopLayout />}

      {/* Lock Screen with Fade + Blur-out transition */}
      <AnimatePresence mode="wait">
        {isLocked && <LockScreen />}
      </AnimatePresence>
    </div>
  )
}

function App() {
  return (
    <OSProvider>
      <AppContent />
    </OSProvider>
  )
}

export default App
