import React, { useEffect, useState, useCallback } from 'react'
import {
  ArrowUpRight,
  Sun,
  Cloud,
  CloudRain,
  CloudSun,
  CloudFog,
  CloudLightning,
  Droplets,
  Wind,
  Thermometer
} from 'lucide-react'
import { weatherCitiesData, type WeatherCityConfig } from '../data/widgets'
import { useOS } from '../context/OSContext'

interface CityWeatherState {
  tempC: number
  apparentTempC: number
  humidity: number
  windSpeed: number
  condition: string
  weatherCode: number
  isLoading: boolean
  isLive: boolean
}

const getWeatherIconAndCondition = (code: number) => {
  if (code === 0) {
    return {
      condition: 'Clear Sky',
      icon: <Sun className="w-5 h-5 text-amber-400 shrink-0" />,
      dotColor: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]'
    }
  }
  if (code === 1 || code === 2) {
    return {
      condition: 'Partly Cloudy',
      icon: <CloudSun className="w-5 h-5 text-amber-300 shrink-0" />,
      dotColor: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'
    }
  }
  if (code === 3) {
    return {
      condition: 'Overcast',
      icon: <Cloud className="w-5 h-5 text-slate-300 shrink-0" />,
      dotColor: 'bg-slate-400 shadow-[0_0_8px_rgba(148,163,189,0.6)]'
    }
  }
  if (code === 45 || code === 48) {
    return {
      condition: 'Foggy',
      icon: <CloudFog className="w-5 h-5 text-slate-400 shrink-0" />,
      dotColor: 'bg-slate-400 shadow-[0_0_8px_rgba(148,163,189,0.5)]'
    }
  }
  if (code >= 51 && code <= 67) {
    return {
      condition: 'Rain',
      icon: <CloudRain className="w-5 h-5 text-blue-400 shrink-0" />,
      dotColor: 'bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.7)]'
    }
  }
  if (code >= 71 && code <= 77) {
    return {
      condition: 'Snow',
      icon: <Cloud className="w-5 h-5 text-indigo-300 shrink-0" />,
      dotColor: 'bg-indigo-300 shadow-[0_0_8px_rgba(165,180,252,0.7)]'
    }
  }
  if (code >= 80 && code <= 82) {
    return {
      condition: 'Showers',
      icon: <CloudRain className="w-5 h-5 text-cyan-400 shrink-0" />,
      dotColor: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)]'
    }
  }
  if (code >= 95) {
    return {
      condition: 'Thunderstorm',
      icon: <CloudLightning className="w-5 h-5 text-purple-400 shrink-0" />,
      dotColor: 'bg-purple-400 shadow-[0_0_8px_rgba(192,132,252,0.7)]'
    }
  }
  return {
    condition: 'Mainly Clear',
    icon: <Sun className="w-5 h-5 text-amber-400 shrink-0" />,
    dotColor: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'
  }
}

export const WeatherCardWidget: React.FC = () => {
  const { activeWeatherEffect, manualWeatherEffect, setWeatherEffect, setCurrentWeatherCode } = useOS()
  const [unit, setUnit] = useState<'C' | 'F'>('C')
  const [weatherMap, setWeatherMap] = useState<Record<string, CityWeatherState>>(() => {
    const initial: Record<string, CityWeatherState> = {}
    weatherCitiesData.forEach(city => {
      initial[city.id] = {
        tempC: city.defaultTemp,
        apparentTempC: city.defaultTemp,
        humidity: 75,
        windSpeed: 8,
        condition: city.defaultCondition,
        weatherCode: city.weatherCode,
        isLoading: true,
        isLive: false
      }
    })
    return initial
  })

  const fetchCityWeather = useCallback(async (city: WeatherCityConfig) => {
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 6000)

      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`
      const res = await fetch(url, { signal: controller.signal })
      clearTimeout(timeoutId)

      if (!res.ok) throw new Error('Network error')
      const data = await res.json()

      if (data && data.current && typeof data.current.temperature_2m === 'number') {
        const liveTempC = Math.round(data.current.temperature_2m)
        const liveApparentC = typeof data.current.apparent_temperature === 'number'
          ? Math.round(data.current.apparent_temperature)
          : liveTempC
        const liveHumidity = typeof data.current.relative_humidity_2m === 'number'
          ? Math.round(data.current.relative_humidity_2m)
          : 80
        const liveWind = typeof data.current.wind_speed_10m === 'number'
          ? Math.round(data.current.wind_speed_10m)
          : 6
        const liveCode = data.current.weather_code || 0
        const { condition } = getWeatherIconAndCondition(liveCode)

        // Sync live weather code with global OS wallpaper
        setCurrentWeatherCode(liveCode)

        setWeatherMap(prev => ({
          ...prev,
          [city.id]: {
            tempC: liveTempC,
            apparentTempC: liveApparentC,
            humidity: liveHumidity,
            windSpeed: liveWind,
            condition,
            weatherCode: liveCode,
            isLoading: false,
            isLive: true
          }
        }))
      }
    } catch {
      // Keep initial default fallback values silently
      setWeatherMap(prev => ({
        ...prev,
        [city.id]: {
          ...(prev[city.id] || {
            tempC: city.defaultTemp,
            apparentTempC: city.defaultTemp,
            humidity: 75,
            windSpeed: 8,
            condition: city.defaultCondition,
            weatherCode: city.weatherCode,
            isLoading: false,
            isLive: false
          }),
          isLoading: false
        }
      }))
    }
  }, [])

  useEffect(() => {
    weatherCitiesData.forEach(city => {
      fetchCityWeather(city)
    })

    // Poll live weather every 5 minutes
    const intervalId = setInterval(() => {
      weatherCitiesData.forEach(city => fetchCityWeather(city))
    }, 300000)

    return () => clearInterval(intervalId)
  }, [fetchCityWeather])

  const toggleUnit = () => {
    setUnit(prev => (prev === 'C' ? 'F' : 'C'))
  }

  const formatTemp = (tempC: number) => {
    if (unit === 'F') {
      return Math.round((tempC * 9) / 5 + 32)
    }
    return tempC
  }

  // SINGLE FEATURED CITY LAYOUT (Bangalore, Karnataka)
  if (weatherCitiesData.length === 1) {
    const city = weatherCitiesData[0]
    const currentWeather = weatherMap[city.id] || {
      tempC: city.defaultTemp,
      apparentTempC: city.defaultTemp,
      humidity: 85,
      windSpeed: 6,
      condition: city.defaultCondition,
      weatherCode: city.weatherCode,
      isLoading: false,
      isLive: false
    }
    const { icon } = getWeatherIconAndCondition(currentWeather.weatherCode)

    return (
      <div
        role="region"
        aria-label="Bangalore, Karnataka Live Weather"
        className="p-3.5 rounded-2xl glass-panel-subtle shadow-xs transition-all duration-200 hover:shadow-md select-none space-y-3"
      >
        {/* Header: City, State & Live status indicator */}
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-mono tracking-wider font-bold text-slate-900 dark:text-white uppercase">
                {city.name}
              </span>
              <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-[10px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>LIVE</span>
              </span>
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-300 font-mono font-semibold mt-0.5">
              {city.region || 'Karnataka, India'}
            </div>
          </div>

          <a
            href={city.url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View full forecast for ${city.name}`}
            className="p-1 rounded-lg text-slate-700 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Main Temperature & Condition Row */}
        <div className="flex items-center justify-between pt-0.5">
          {/* Temperature with C/F Toggle */}
          <div className="flex items-baseline gap-1.5">
            <span className="text-4xl font-normal tracking-tight text-slate-950 dark:text-white leading-none">
              {formatTemp(currentWeather.tempC)}&deg;
            </span>
            <button
              type="button"
              onClick={toggleUnit}
              title="Click to toggle Celsius / Fahrenheit"
              className="text-xs font-mono font-bold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer focus:outline-none"
            >
              {unit}
            </button>
          </div>

          {/* Condition Icon & Text */}
          <div className="flex items-center gap-2 text-right">
            <div className="flex flex-col items-end">
              <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                {currentWeather.condition}
              </span>
              <span className="text-xs text-slate-700 dark:text-slate-300 font-mono font-semibold">
                Feels {formatTemp(currentWeather.apparentTempC)}&deg;{unit}
              </span>
            </div>
            <div className="p-2 rounded-xl bg-white/60 dark:bg-white/10 border border-white/50 dark:border-white/15 shadow-inner">
              {icon}
            </div>
          </div>
        </div>

        {/* Bottom Metrics: Feels Like, Humidity & Wind */}
        <div className="grid grid-cols-3 gap-1 pt-2 border-t border-black/10 dark:border-white/10 text-xs">
          <div className="flex items-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
            <Thermometer className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span className="font-mono truncate">{formatTemp(currentWeather.apparentTempC)}&deg;{unit}</span>
          </div>
          <div className="flex items-center justify-center gap-1 font-semibold text-slate-800 dark:text-slate-200">
            <Droplets className="w-3.5 h-3.5 text-cyan-700 dark:text-cyan-400 shrink-0" />
            <span className="font-mono">{currentWeather.humidity}%</span>
          </div>
          <div className="flex items-center justify-end gap-1 font-semibold text-slate-800 dark:text-slate-200">
            <Wind className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400 shrink-0" />
            <span className="font-mono truncate">{currentWeather.windSpeed} km/h</span>
          </div>
        </div>

        {/* Wallpaper Weather Live Theme Controller */}
        <div className="pt-2 border-t border-black/10 dark:border-white/10 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Live Wallpaper Theme:
            </span>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/20 capitalize font-semibold">
              {manualWeatherEffect ? `${manualWeatherEffect} (forced)` : `Auto: ${activeWeatherEffect}`}
            </span>
          </div>

          <div className="grid grid-cols-5 gap-1 text-[10px] font-medium">
            <button
              type="button"
              onClick={() => setWeatherEffect(null)}
              title="Sync automatically with live weather"
              className={`py-1 px-1 rounded-lg text-center transition-all ${
                manualWeatherEffect === null
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
              }`}
            >
              Auto
            </button>
            <button
              type="button"
              onClick={() => setWeatherEffect('rain')}
              title="Preview Live Raining theme"
              className={`py-1 px-1 rounded-lg text-center transition-all ${
                manualWeatherEffect === 'rain'
                  ? 'bg-blue-600 text-white font-bold shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
              }`}
            >
              🌧️ Rain
            </button>
            <button
              type="button"
              onClick={() => setWeatherEffect('thunder')}
              title="Preview Live Rain + Thunder theme"
              className={`py-1 px-1 rounded-lg text-center transition-all ${
                manualWeatherEffect === 'thunder'
                  ? 'bg-purple-600 text-white font-bold shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
              }`}
            >
              ⛈️ Storm
            </button>
            <button
              type="button"
              onClick={() => setWeatherEffect('clouds')}
              title="Preview Cloud theme"
              className={`py-1 px-1 rounded-lg text-center transition-all ${
                manualWeatherEffect === 'clouds'
                  ? 'bg-slate-600 text-white font-bold shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
              }`}
            >
              ☁️ Cloud
            </button>
            <button
              type="button"
              onClick={() => setWeatherEffect('clear')}
              title="Preview Clear sky theme"
              className={`py-1 px-1 rounded-lg text-center transition-all ${
                manualWeatherEffect === 'clear'
                  ? 'bg-amber-600 text-white font-bold shadow-xs'
                  : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-slate-300'
              }`}
            >
              ☀️ Clear
            </button>
          </div>
        </div>
      </div>
    )
  }

  // MULTI-CITY GRID LAYOUT FALLBACK
  return (
    <div
      role="region"
      aria-label="Current Weather"
      className="grid grid-cols-2 gap-2.5 select-none"
    >
      {weatherCitiesData.map(city => {
        const currentWeather = weatherMap[city.id] || {
          tempC: city.defaultTemp,
          apparentTempC: city.defaultTemp,
          humidity: 75,
          windSpeed: 8,
          condition: city.defaultCondition,
          weatherCode: city.weatherCode,
          isLoading: false,
          isLive: false
        }
        const { dotColor } = getWeatherIconAndCondition(currentWeather.weatherCode)

        return (
          <div
            key={city.id}
            className="p-3.5 rounded-2xl glass-panel-subtle flex flex-col justify-between shadow-xs transition-all duration-200 hover:shadow-md"
          >
            {/* City Title with top-right arrow link */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono tracking-wider font-semibold text-slate-600 dark:text-slate-300 uppercase">
                {city.name}
              </span>
              <a
                href={city.url || '#'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View full forecast for ${city.name}`}
                className="text-slate-400 hover:text-slate-800 dark:hover:text-white transition-colors"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Temperature */}
            <div className="my-1.5 flex items-baseline gap-1">
              <span className="text-3xl font-light tracking-tight text-slate-900 dark:text-white leading-none">
                {formatTemp(currentWeather.tempC)}&deg;
              </span>
              <button
                type="button"
                onClick={toggleUnit}
                className="text-[10px] font-mono text-blue-500 hover:underline cursor-pointer"
              >
                {unit}
              </button>
            </div>

            {/* Condition with indicator dot */}
            <div className="flex items-center space-x-1.5 pt-0.5">
              <span className={`w-2.5 h-2.5 rounded-full ${dotColor} shrink-0`} />
              <span className="text-[11px] text-slate-600 dark:text-slate-400 font-medium truncate">
                {currentWeather.condition}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
