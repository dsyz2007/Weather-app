import { useState } from 'react'
import '../App.css'

function WeatherDisplay(props) {
    if(!props.weather) return null //no data yet lol

    const iconCode = props.weather.weather[0].icon
    const iconURL = `https://openweathermap.org/img/wn/${iconCode}@2x.png`

    return (
        <div className="weather-card">
            <h2 className="location-name">{props.weather.name}</h2>
            <p className="weather-desc">{props.weather.weather[0].description}</p>
            {iconURL && <img className="weather-icon"  src={iconURL}  alt='weather icon'></img>}
            <p className="temperature">{Math.round(props.weather.main.temp - 273.15)} °C</p>   {/*Convert Kelvins to Degree Celcius is found in GCE A-lvl H2 Physics syllabus btw*/}
        </div>
    )
}

export default WeatherDisplay
