import { useEffect, useState } from 'react'
import './App.css'

const getBackgroundImage = (weathermain) => {
  switch (weathermain) {
    case 'Clear':
      return 'url(https://images.unsplash.com/photo-1751878733284-5b013bba549c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)';
    case 'Clouds':
      return 'url(https://images.pexels.com/photos/33175889/pexels-photo-33175889.jpeg?_gl=1*thyoek*_ga*MTM2NjczMTIwNS4xNzk2NzQyOTUy*_ga_8JE65Q40S6*czE3OTY3NDI5NTEkbzEkZzAkdDE3OTY3NDI5NTEkajYwJGwwJGgw)';
    case 'Rain':
      return 'url(https://images.unsplash.com/photo-1772354011434-e6d5ff04c211?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)';
    case 'Snow':
      return 'url(https://plus.unsplash.com/premium_photo-1667579187855-63080761a96a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)';
    case 'Thunderstorm':
      return 'url(https://images.unsplash.com/photo-1561495249-db07c3bbe793?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D)';
    default:
      return 'url(https://i0.wp.com/picjumbo.com/wp-content/uploads/serene-mountain-lake-after-sunset-reflection-background-free-image.jpeg?w=2210&quality=70)';
  }
}

function App() {
  const [data, setData] = useState(null)
  const [input, setInput] = useState('')
  const [city, setCity] = useState('London')


  useEffect(() => {
    if (!city) return; // Exit if city is empty
    const apiKey = import.meta.env.VITE_WEATHER_API_KEY

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then(res => res.json())
      .then(data => {
        console.log(data)
        if (data.cod === 200) {
          setData(data)
        } else {
          alert('City not found!')
          setData(null)
        }
      })
      .catch(error => console.error('Error fetching data:', error))
  }, [city])
    const handleSearch = (e) => {
      e.preventDefault()
      if (input.trim() === '') return
      setCity(input.trim())
      setInput('')
    }

  return (
    <div className="App"
      style={{ 
        backgroundImage: getBackgroundImage(data?.weather?.[0]?.main),
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh'
      }}>
      <h1>Weather API</h1>
      <p>Current Weather</p>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter city name ..."
        />
        <button type="submit">Search</button>
      </form>

      {data && (
        <section className="weather-card">
          <h2>{data.name}</h2>
          <h3>Date: {new Date().toLocaleDateString()}</h3>
          <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} alt={data.weather[0].description} />
          <p>Temperature: {data.main.temp} °C</p>
          <p>Humidity: {data.main.humidity} %</p>
          <p>Weather: {data.weather[0].description}</p>
          <p>Pressure: {data.main.pressure} hPa</p>
          <p>Minimum Temperature: {data.main.temp_min} °C</p>
          <p>Maximum Temperature: {data.main.temp_max} °C</p>
          <p>Feels Like: {data.main.feels_like} °C</p>
          <p>Cloudiness: {data.clouds.all} %</p>
          <p>Sunrise: {new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</p>
          <p>Sunset:{" "}
  {new Date((Number(data.sys.sunset) + Number(data.timezone)) * 1000).toLocaleTimeString(
    "en-US",
    { timeZone: "UTC" }
  )}
</p>

        </section>
      )}
    </div>
  )       
  }

export default App

