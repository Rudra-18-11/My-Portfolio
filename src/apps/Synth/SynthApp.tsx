import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Activity } from 'lucide-react'
import { synthConfig, synthNotes, type SynthNote } from '../../data/synth'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  color: string
  alpha: number
  life: number
  maxLife: number
}

// Map musical note to radiant chromatic color
const NOTE_COLORS: Record<string, string> = {
  C: '#38bdf8',
  D: '#818cf8',
  E: '#c084fc',
  F: '#f472b6',
  G: '#fb7185',
  A: '#f59e0b',
  B: '#34d399'
}

export const SynthApp: React.FC = () => {
  // Waveform state
  const [waveform, setWaveform] = useState<OscillatorType>(synthConfig.defaultWaveform)

  // 4 Knobs state: decay, reverb, size, spread
  const [knobValues, setKnobValues] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {}
    synthConfig.knobs.forEach(k => {
      initial[k.id] = k.defaultValue
    })
    return initial
  })

  // Active note readout
  const [activeNote, setActiveNote] = useState<SynthNote | null>(null)
  const isMouseDownRef = useRef(false)

  // Web Audio API refs
  const audioCtxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const filterNodeRef = useRef<BiquadFilterNode | null>(null)
  const activeOscillatorsRef = useRef<Map<string, { osc: OscillatorNode; gain: GainNode }>>(new Map())

  // Particle Canvas refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const animFrameIdRef = useRef<number | null>(null)

  // Initialize Web Audio graph
  const getAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioCtx()
      const master = ctx.createGain()
      master.gain.value = 0.75

      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = knobValues.size

      filter.connect(master)
      master.connect(ctx.destination)

      audioCtxRef.current = ctx
      masterGainRef.current = master
      filterNodeRef.current = filter
    }

    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume()
    }

    return { ctx: audioCtxRef.current, filter: filterNodeRef.current! }
  }, [knobValues.size])

  // Update filter cutoff when 'size' knob changes
  useEffect(() => {
    if (filterNodeRef.current && audioCtxRef.current) {
      filterNodeRef.current.frequency.setTargetAtTime(knobValues.size, audioCtxRef.current.currentTime, 0.05)
    }
  }, [knobValues.size])

  // Spawn visual particles on key press
  const spawnParticles = useCallback((note: SynthNote, keyXRatio: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const baseColorKey = note.note.charAt(0)
    const color = NOTE_COLORS[baseColorKey] || '#38bdf8'
    const spawnX = keyXRatio * canvas.width
    const spawnY = canvas.height - 20

    const particleCount = 28
    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI - Math.PI / 2 // burst upwards
      const speed = Math.random() * 4 + 2
      particlesRef.current.push({
        x: spawnX + (Math.random() - 0.5) * 16,
        y: spawnY,
        vx: Math.cos(angle) * speed * (0.8 + Math.random() * 0.4),
        vy: -Math.abs(Math.sin(angle)) * speed * 1.5 - 1.5,
        radius: Math.random() * 3 + 1.5,
        color,
        alpha: 1,
        life: 0,
        maxLife: Math.random() * 45 + 35
      })
    }
  }, [])

  // Canvas particle animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || 600
      canvas.height = canvas.parentElement?.clientHeight || 200
    }
    resize()
    window.addEventListener('resize', resize)

    const render = () => {
      ctx.fillStyle = 'rgba(12, 15, 20, 0.22)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // Draw subtle horizontal frequency oscilloscope grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)'
      ctx.lineWidth = 1
      for (let y = 30; y < canvas.height; y += 30) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Update and draw particles
      const particles = particlesRef.current
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.08 // soft gravity
        p.vx *= 0.98 // air drag
        p.life++
        p.alpha = Math.max(0, 1 - p.life / p.maxLife)

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.shadowBlur = 8
        ctx.shadowColor = p.color
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        if (p.life >= p.maxLife || p.y > canvas.height + 20) {
          particles.splice(i, 1)
        }
      }

      animFrameIdRef.current = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      if (animFrameIdRef.current) cancelAnimationFrame(animFrameIdRef.current)
    }
  }, [])

  // Start playing a note
  const playNote = useCallback(
    (note: SynthNote, keyIndex: number, totalKeys: number) => {
      setActiveNote(note)
      spawnParticles(note, (keyIndex + 0.5) / totalKeys)

      try {
        const { ctx, filter } = getAudioContext()
        const now = ctx.currentTime

        // Stop existing note if playing
        const existing = activeOscillatorsRef.current.get(note.note)
        if (existing) {
          existing.gain.gain.cancelScheduledValues(now)
          existing.gain.gain.setValueAtTime(0, now)
          existing.osc.stop(now)
          activeOscillatorsRef.current.delete(note.note)
        }

        const osc = ctx.createOscillator()
        const noteGain = ctx.createGain()

        osc.type = waveform
        osc.frequency.setValueAtTime(note.freq, now)

        // Detune spread calculation
        if (knobValues.spread > 0) {
          osc.detune.setValueAtTime((Math.random() - 0.5) * knobValues.spread * 25, now)
        }

        // Envelope: Fast attack, decay ramp based on knob
        noteGain.gain.setValueAtTime(0.0001, now)
        noteGain.gain.linearRampToValueAtTime(0.4, now + 0.02)
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + knobValues.decay)

        osc.connect(noteGain)
        noteGain.connect(filter)

        osc.start(now)
        osc.stop(now + knobValues.decay + 0.1)

        activeOscillatorsRef.current.set(note.note, { osc, gain: noteGain })
      } catch {
        // AudioContext restricted before gesture
      }
    },
    [getAudioContext, waveform, knobValues.decay, knobValues.spread, spawnParticles]
  )

  // Release note
  const stopNote = useCallback(
    (note: SynthNote) => {
      if (activeNote?.note === note.note) {
        setActiveNote(null)
      }
    },
    [activeNote]
  )

  // Handle knob adjustment via scroll wheel or drag
  const adjustKnob = (id: string, delta: number) => {
    setKnobValues(prev => {
      const knob = synthConfig.knobs.find(k => k.id === id)
      if (!knob) return prev
      const current = prev[id]
      const next = Math.max(knob.min, Math.min(knob.max, current + delta * knob.step))
      return { ...prev, [id]: Number(next.toFixed(2)) }
    })
  }

  const waveforms: { type: OscillatorType; label: string }[] = [
    { type: 'sine', label: 'Sine' },
    { type: 'triangle', label: 'Tri' },
    { type: 'sawtooth', label: 'Saw' },
    { type: 'square', label: 'Square' }
  ]

  return (
    <div
      role="region"
      aria-label="Interactive Synthesizer"
      onMouseUp={() => {
        isMouseDownRef.current = false
      }}
      className="flex-1 flex flex-col h-full overflow-hidden select-none bg-[#0c0f14] text-slate-200 font-sans"
    >
      {/* Top Synthesizer Control Rack */}
      <div className="shrink-0 p-4 sm:p-5 bg-[#141820] border-b border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Note Readout Digital Screen (Required by specification) */}
          <div className="flex items-center space-x-3 bg-black/60 rounded-xl px-4 py-2 border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
            <Activity className="w-5 h-5 text-cyan-400 animate-pulse" />
            <div>
              <div className="text-[10px] font-mono tracking-widest text-cyan-500 uppercase">
                ACTIVE NOTE READOUT
              </div>
              <div className="text-base sm:text-lg font-mono font-bold text-white tracking-wider">
                {activeNote ? (
                  <span>
                    {activeNote.note}{' '}
                    <span className="text-xs text-cyan-400 font-normal">
                      ({activeNote.freq.toFixed(2)} Hz)
                    </span>
                  </span>
                ) : (
                  <span className="text-slate-500 text-sm">-- NO NOTE --</span>
                )}
              </div>
            </div>
          </div>

          {/* 4 Waveform Selector Buttons (Required by specification) */}
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider hidden sm:inline mr-1">
              WAVE:
            </span>
            {waveforms.map(w => {
              const isActive = waveform === w.type

              return (
                <button
                  key={w.type}
                  type="button"
                  onClick={() => setWaveform(w.type)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-cyan-500 text-black shadow-[0_0_12px_rgba(6,182,212,0.5)] font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isActive ? 'bg-black' : 'bg-slate-600'
                    }`}
                  />
                  <span>{w.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 4 Knobs (decay, reverb, size, spread; scroll to adjust) (Required by specification) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-1">
          {synthConfig.knobs.map(knob => {
            const val = knobValues[knob.id]
            const percent = (val - knob.min) / (knob.max - knob.min)
            const rotationDeg = percent * 270 - 135

            return (
              <div
                key={knob.id}
                onWheel={e => {
                  e.preventDefault()
                  adjustKnob(knob.id, e.deltaY < 0 ? 1 : -1)
                }}
                className="bg-black/40 rounded-xl p-3 border border-white/10 flex flex-col items-center justify-between group hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex justify-between items-center w-full text-[10px] font-mono text-slate-400 uppercase">
                  <span>{knob.label}</span>
                  <span className="text-cyan-400 font-bold">
                    {val}
                    {knob.unit}
                  </span>
                </div>

                {/* Rotary Knob Graphic */}
                <div className="relative w-12 h-12 my-2 cursor-ns-resize flex items-center justify-center">
                  {/* Outer Knob Rim */}
                  <div className="w-11 h-11 rounded-full bg-gradient-to-b from-[#2a303c] to-[#12161f] border-2 border-white/20 shadow-md flex items-center justify-center">
                    {/* Rotating Indicator Needle */}
                    <div
                      style={{ transform: `rotate(${rotationDeg}deg)` }}
                      className="w-full h-full relative transition-transform duration-75 flex justify-center items-start pt-1"
                    >
                      <div className="w-1 h-3 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
                    </div>
                  </div>
                </div>

                <span className="text-[9px] font-mono text-slate-500">
                  Scroll to tweak
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Particle Visualizer Canvas (Required by specification) */}
      <div className="flex-1 relative w-full overflow-hidden bg-[#0c0f14] min-h-[140px]">
        <canvas ref={canvasRef} className="w-full h-full absolute inset-0 block" />

        {/* Ambient watermark */}
        <div className="absolute top-3 left-4 text-[10px] font-mono tracking-widest text-slate-600 uppercase pointer-events-none">
          PARTICLE AUDIO SPECTRUM &bull; STEREO BUS
        </div>
      </div>

      {/* Interactive Piano Keyboard (Click or Drag to Play) (Required by specification) */}
      <div className="shrink-0 p-3 sm:p-5 bg-[#141820] border-t border-white/10">
        <div className="max-w-4xl mx-auto flex items-stretch h-28 sm:h-32 relative select-none rounded-xl overflow-hidden shadow-2xl border border-white/20">
          {synthNotes.map((note, index) => {
            const isPlaying = activeNote?.note === note.note

            if (note.isBlack) {
              // Black Keys
              return (
                <button
                  key={note.note}
                  type="button"
                  onMouseDown={() => {
                    isMouseDownRef.current = true
                    playNote(note, index, synthNotes.length)
                  }}
                  onMouseEnter={() => {
                    if (isMouseDownRef.current) {
                      playNote(note, index, synthNotes.length)
                    }
                  }}
                  onMouseUp={() => stopNote(note)}
                  onMouseLeave={() => stopNote(note)}
                  style={{
                    left: `calc(${(index / synthNotes.length) * 100}% - 1.2%)`
                  }}
                  className={`absolute top-0 z-20 w-[3.8%] h-[60%] rounded-b-md transition-all cursor-pointer ${
                    isPlaying
                      ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(6,182,212,0.8)]'
                      : 'bg-black text-slate-400 hover:bg-slate-800 border-x border-b border-white/20'
                  }`}
                >
                  <span className="absolute bottom-1.5 left-0 right-0 text-[9px] font-mono text-center">
                    {note.keyLabel}
                  </span>
                </button>
              )
            }

            // White Keys
            return (
              <button
                key={note.note}
                type="button"
                onMouseDown={() => {
                  isMouseDownRef.current = true
                  playNote(note, index, synthNotes.length)
                }}
                onMouseEnter={() => {
                  if (isMouseDownRef.current) {
                    playNote(note, index, synthNotes.length)
                  }
                }}
                onMouseUp={() => stopNote(note)}
                onMouseLeave={() => stopNote(note)}
                className={`flex-1 h-full rounded-b-lg border-r border-slate-300 dark:border-slate-800 transition-all cursor-pointer flex flex-col justify-end pb-2 items-center ${
                  isPlaying
                    ? 'bg-cyan-400 text-black shadow-inner'
                    : 'bg-[#fafafa] hover:bg-slate-100 text-slate-700 active:bg-cyan-100'
                }`}
              >
                <span className="text-[10px] font-bold font-mono">{note.note}</span>
                <span className="text-[9px] font-mono text-slate-400">
                  {note.keyLabel}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
