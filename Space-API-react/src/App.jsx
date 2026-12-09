import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setData] = useState(null)

  {/* Fetch data from the NASA APOD API when the component mounts */}
  useEffect(() => {
    const apiKey = import.meta.env.VITE_NASA_API_KEY

    fetch(`https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=${apiKey}`)
      .then(response => response.json())
      .then(data => {
        console.log(data)
        setData(data)
      })
      .catch(error => console.error('Error fetching data:', error))
  }, [])

  return (
    <div className="App">
      <h1>NASA Astronomy Picture of the Day</h1>
      <p>Welcome to the NASA APOD!</p>
      {/* Render the APOD data if available */}
      {data && (
        <section className="apod-card">
          <h2>{data[0].title}</h2>
          <p>{data[0].date}</p>
          <img src={data[0].hdurl} alt={data[0].title} />
          <div dangerouslySetInnerHTML={{ __html: data[0].explanation }} />

        </section>
      )}
    </div>
  )
}

export default App
