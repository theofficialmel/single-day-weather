import  { useEffect, useState } from 'react'
import './weather.css'

const Weather = () => {
const search = async (city)=>{
const [Weatherdata, setWeatherData] = useState 
 try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.Vite_APP_ID}`
    
    const response = await fetch(url); 
    const data = await response.json();
    console.log(data);
} catch(error) {

 }
} 
  
useEffect(() => {
    search("charlotte");
},[])

return (
    <div>
    <h1>Weather</h1>
    
    
    </div>
  )
}

export default Weather