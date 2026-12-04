import { assetUrl } from '../utils/assetUrl'

export interface SongItem {
  id: string
  title: string
  artist: string
  album: string
  duration: string
  cover: string
  bpm: number
}

export const musicData: {
  playlistName: string
  songs: SongItem[]
} = {
  playlistName: "Deep Focus Flow Sessions",
  songs: [
    {
      id: "song-1",
      title: "Midnight Rain & Tape Keys",
      artist: "Komorebi Soundscapes",
      album: "Analog Reverie Vol. 1",
      duration: "3:42",
      cover: assetUrl("assets/music/cover1.svg"),
      bpm: 78
    },
    {
      id: "song-2",
      title: "Neon Horizon 2084",
      artist: "Vector Memory",
      album: "Cybernetic Drift",
      duration: "4:15",
      cover: assetUrl("assets/music/cover2.svg"),
      bpm: 110
    },
    {
      id: "song-3",
      title: "Boreal Forest Whispers",
      artist: "Solitude Protocol",
      album: "Natural Resonance",
      duration: "5:08",
      cover: assetUrl("assets/music/cover3.svg"),
      bpm: 64
    }
  ]
}
