import { assetUrl } from '../utils/assetUrl'

export interface ThemeSwatch {
  id: 'blue' | 'purple' | 'green' | 'dark'
  name: string
  color: string
  border: string
}

export interface WeatherCityConfig {
  id: string
  name: string
  region?: string
  shortName: string
  latitude: number
  longitude: number
  defaultTemp: number
  defaultCondition: string
  weatherCode: number
  url?: string
}

export interface NowPlayingTrack {
  id: string
  title: string
  artist: string
  duration: string
  previewAudioUrl?: string
}

export interface NowPlayingData {
  title: string
  playlistTitle: string
  playlistUrl: string
  coverArt: string
  tracks: NowPlayingTrack[]
  spotifyUrl: string
}

export interface LanguageItem {
  id: string
  countryCode: string
  name: string
  statusLabel?: string
  note?: string
  progress: number // percentage 0-100
  levelOrStreak?: string
  color: string
}

export interface LanguagesData {
  streak: number
  streakLabel: string
  platformLabel: string
  languages: LanguageItem[]
}

export const themeSwatches: ThemeSwatch[] = [
  { id: 'blue', name: 'Sky Blue', color: '#8cb1d7', border: '#6f95bb' },
  { id: 'purple', name: 'Lavender', color: '#b6a7d8', border: '#9987bf' },
  { id: 'green', name: 'Emerald', color: '#9ec2a3', border: '#7c9f81' },
  { id: 'dark', name: 'Midnight', color: '#222934', border: '#3b4759' }
]

export const weatherCitiesData: WeatherCityConfig[] = [
  {
    id: 'bangalore',
    name: 'BANGALORE',
    region: 'Karnataka, India',
    shortName: 'BLR',
    latitude: 12.9716,
    longitude: 77.5946,
    defaultTemp: 21,
    defaultCondition: 'Overcast',
    weatherCode: 3,
    url: 'https://weather.com/weather/today/l/Bengaluru+Karnataka+India?canonicalCityId=6c1d76587d55eb9d045d4484bc674d8de9be5ab3f4a38cbba5863c0a4e76d376'
  }
]

export const nowPlayingData: NowPlayingData = {
  title: 'NOW PLAYING',
  playlistTitle: 'lo-fi coding ✩ rudra ✩',
  playlistUrl: 'https://open.spotify.com',
  coverArt: assetUrl('assets/album-cover.svg'),
  spotifyUrl: 'https://open.spotify.com/artist/73A3bLnfnz5zqQvNuW5NZp',
  tracks: [
    { id: '1', title: 'Glue', artist: 'BICEP', duration: '4:29' },
    { id: '2', title: 'Apricots', artist: 'BICEP', duration: '4:06' },
    { id: '3', title: 'Opal', artist: 'BICEP', duration: '4:31' },
    { id: '4', title: 'Water', artist: 'BICEP', duration: '5:02' }
  ]
}

export const languagesData: LanguagesData = {
  streak: 3,
  streakLabel: 'LANGUAGES • 100% FLUENT',
  platformLabel: 'PROFICIENCY',
  languages: [
    {
      id: 'english',
      countryCode: 'EN',
      name: 'English',
      statusLabel: 'fluent',
      note: 'Professional & technical working proficiency',
      progress: 100,
      color: '#3b82f6'
    },
    {
      id: 'hindi',
      countryCode: 'HI',
      name: 'Hindi',
      statusLabel: 'fluent',
      note: 'Native / bilingual working fluency',
      progress: 100,
      color: '#f59e0b'
    },
    {
      id: 'odia',
      countryCode: 'OD',
      name: 'Odia',
      statusLabel: 'fluent',
      note: 'Native language fluency',
      progress: 100,
      color: '#10b981'
    }
  ]
}
