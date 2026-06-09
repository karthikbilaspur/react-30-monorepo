import { useState } from 'react'

type WeatherData = {
  city: string
  temp: number
  condition: string
  humidity: number
  wind: number
}

const mockWeather: Record<string, WeatherData> = {
  'mumbai': { city: 'Mumbai', temp: 32, condition: 'Humid', humidity: 78, wind: 12 },
  'delhi': { city: 'Delhi', temp: 28, condition: 'Hazy', humidity: 45, wind: 8 },
  'bangalore': { city: 'Bangalore', temp: 24, condition: 'Pleasant', humidity: 60, wind: 10 },
  't narasipur': { city: 'T Narasipur', temp: 29, condition: 'Partly Cloudy', humidity: 65, wind: 6 },
}

export default function App() {
  const [city, setCity] = useState('T Narasipur')
  const [weather, setWeather] = useState<WeatherData | null>(mockWeather['t narasipur'])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = () => {
    if (!city.trim()) return
    setLoading(true)
    setError('')

    // Mock API delay
    setTimeout(() => {
      const key = city.toLowerCase()
      const data = mockWeather[key]
      if (data) {
        setWeather(data)
      } else {
        setError('City not found. Try: Mumbai, Delhi, Bangalore, T Narasipur')
        setWeather(null)
      }
      setLoading(false)
    }, 600)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') fetchWeather()
  }

  return (
    <div className="app">
      <h1>Day 02 - Weather App</h1>

      <div className="search">
        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter city name..."
        />
        <button onClick={fetchWeather} disabled={loading}>
          {loading? '...' : 'Search'}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather &&!loading && (
        <div className="card">
          <h2>{weather.city}</h2>
          <div className="temp">{weather.temp}°C</div>
          <div className="condition">{weather.condition}</div>

          <div className="details">
            <div>
              <span>Humidity</span>
              <strong>{weather.humidity}%</strong>
            </div>
            <div>
              <span>Wind</span>
              <strong>{weather.wind} km/h</strong>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}