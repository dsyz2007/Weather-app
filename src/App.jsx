import { useState } from 'react'
import SearchBar from "./components/SearchBar.jsx"
import WeatherDisplay from "./components/WeatherDisplay.jsx"
import './App.css'

function App() {

    const [city, setCity] = useState("") //initially blank
    const [weather, setWeather] = useState(null) //later then fill with result fetched from API


    const handleSearch = async() => {    //this async function waits for OpenWeatherMap's API
        const API_KEY = "96177d0e14fe1fc7c04c89eb3e006ca0"
        const url = `http://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=${API_KEY}`    
        const response = await fetch(url)
        const data = await response.json() //store data in json format
        setWeather(data)
    }

    const condition = weather?.weather?.[0]?.main //e.g. Clear OR Clouds OR Rain

    const getBackground = () => { //to help decide the CSS Style in the "App.css" file compatible with current weather
        switch (condition) {
            case "Clear":
                return "linear-gradient(to right, #fceabb, #f8b500)" // sunny background
            case "Clouds":
                return "linear-gradient(to right, #bdc3c7, #2c3e50)" // grey background
            case "Rain":
                return "linear-gradient(to right, #4b79a1, #283e51)" // dark blue background
            default:
                return "linear-gradient(to right, #74ebd5, #acb6e5)" // default background
        }
    }

    return (
        <div style={{minHeight: "50vh", transition: "0.5s ease", background: getBackground()}}>
            <SearchBar city={city}  setCity={setCity}  handleSearch={handleSearch} />
            <WeatherDisplay weather={weather}  setWeather={setWeather} />
        </div>
    )
}

export default App
