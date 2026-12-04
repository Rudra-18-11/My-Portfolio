export interface SynthKnobConfig {
  id: 'decay' | 'reverb' | 'size' | 'spread'
  label: string
  min: number
  max: number
  defaultValue: number
  unit: string
  step: number
}

export interface SynthNote {
  note: string
  freq: number
  isBlack?: boolean
  keyLabel?: string
}

export interface SynthConfig {
  title: string
  subtitle: string
  defaultWaveform: OscillatorType
  knobs: SynthKnobConfig[]
}

export const synthConfig: SynthConfig = {
  title: "Ambient Synthesizer & Web Audio DSP",
  subtitle: "Additive Engine • Particle Visualizer • Moog Filter",
  defaultWaveform: 'sine',
  knobs: [
    { id: 'decay', label: 'Decay', min: 0.1, max: 4.0, defaultValue: 1.2, unit: 's', step: 0.05 },
    { id: 'reverb', label: 'Reverb', min: 0.0, max: 1.0, defaultValue: 0.45, unit: '%', step: 0.02 },
    { id: 'size', label: 'Size', min: 200, max: 8000, defaultValue: 2800, unit: 'Hz', step: 50 },
    { id: 'spread', label: 'Spread', min: 0.0, max: 1.0, defaultValue: 0.5, unit: '%', step: 0.02 }
  ]
}

export const synthNotes: SynthNote[] = [
  { note: 'C3', freq: 130.81, keyLabel: 'Z' },
  { note: 'C#3', freq: 138.59, isBlack: true, keyLabel: 'S' },
  { note: 'D3', freq: 146.83, keyLabel: 'X' },
  { note: 'D#3', freq: 155.56, isBlack: true, keyLabel: 'D' },
  { note: 'E3', freq: 164.81, keyLabel: 'C' },
  { note: 'F3', freq: 174.61, keyLabel: 'V' },
  { note: 'F#3', freq: 185.00, isBlack: true, keyLabel: 'G' },
  { note: 'G3', freq: 196.00, keyLabel: 'B' },
  { note: 'G#3', freq: 207.65, isBlack: true, keyLabel: 'H' },
  { note: 'A3', freq: 220.00, keyLabel: 'N' },
  { note: 'A#3', freq: 233.08, isBlack: true, keyLabel: 'J' },
  { note: 'B3', freq: 246.94, keyLabel: 'M' },
  { note: 'C4', freq: 261.63, keyLabel: 'Q' },
  { note: 'C#4', freq: 277.18, isBlack: true, keyLabel: '2' },
  { note: 'D4', freq: 293.66, keyLabel: 'W' },
  { note: 'D#4', freq: 311.13, isBlack: true, keyLabel: '3' },
  { note: 'E4', freq: 329.63, keyLabel: 'E' },
  { note: 'F4', freq: 349.23, keyLabel: 'R' },
  { note: 'F#4', freq: 369.99, isBlack: true, keyLabel: '5' },
  { note: 'G4', freq: 392.00, keyLabel: 'T' },
  { note: 'G#4', freq: 415.30, isBlack: true, keyLabel: '6' },
  { note: 'A4', freq: 440.00, keyLabel: 'Y' },
  { note: 'A#4', freq: 466.16, isBlack: true, keyLabel: '7' },
  { note: 'B4', freq: 493.88, keyLabel: 'U' },
  { note: 'C5', freq: 523.25, keyLabel: 'I' }
]
