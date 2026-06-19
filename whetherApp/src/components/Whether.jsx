import './Whether.css'
import React, { useEffect } from 'react'
import {useState} from 'react';


import clearIcon from "../icons/Assets/clear.png";
import cloudyIcon from "../icons/Assets/cloud.png";
import drizzleIcon from "../icons/Assets/drizzle.png";
import humidIcon from "../icons/Assets/humidity.png";
import rainIcon from "../icons/Assets/rain.png";
import snowIcon from "../icons/Assets/snow.png";
import windyIcon from "../icons/Assets/wind.png";

const Whether = () => {

    const [whetherData, setWhetherData] = useState({
        humidity: 0,
        windSpeed: 0,
        temperature: 0,
        location: "",
        icon: clearIcon
    });
    const [weatherTheme, setWeatherTheme] = useState("");

    const allIcons = {
        "01d" : clearIcon,
        "01n" : clearIcon,
        "02d" : cloudyIcon,
        "03d" : cloudyIcon,
        "03n" : cloudyIcon,
        "04d" : drizzleIcon,
        "04n" : drizzleIcon,
        "09d" : rainIcon,
        "09n" : rainIcon,
        "10d" : rainIcon,
        "10n" : rainIcon,
        "13d" : snowIcon,
        "13n" : snowIcon,

    }

    const search = async(city) =>{

        try{
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${import.meta.env.VITE_APP_ID}&units=metric`;
            const response = await fetch(url);
            const data = await response.json();
            console.log(data);

            const icon = allIcons[data.weather[0].icon] || clearIcon

            const newData = {
                humidity : data.main.humidity,
                windSpeed : data.wind.speed,
                temperature : Math.floor(data.main.temp),
                location : data.name,
                icon : icon
            }

            setWhetherData(newData);
            updateUI(newData);
            }  
        catch(error){
            console.log(error);
        }

    }

    useEffect(()=>{
        search("kolkata");
    },[])

    function updateUI(data){
        
            if(data.temperature > 36){
                document.querySelector('.WhetherAppContainer').classList.add("hot");
                document.querySelector('.otherDetails').classList.add('iconInvert');
                console.log("classlist added")
            }
    }

    function takeAction(){
        let a = document.querySelector(".locationInput").value;
        search(a);
        document.querySelector(".locationInput").value = "";
    }

    function updateUI(data){

    if(data.temperature > 36){
        setWeatherTheme("hot");
    }
    else if(data.temperature < 15){
        setWeatherTheme("cold");
    }
    else{
        setWeatherTheme("");
    }
}

    

  return (
    <>
    <div className={`WhetherAppContainer ${weatherTheme}`}>
        <div className="headerPart">
            <input type="text" placeholder='Enter Location' className='locationInput' 
                onKeyDown={(e) => {
                    if(e.key === "Enter"){
                        search(e)
                    }
                }}
            />
            <button className="searchButton" onClick={takeAction}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"  fill="#000000"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
            </button>
        </div>

        <div className="whetherIconContainer">
            <img className='whetherIcon' src={whetherData.icon} />
        </div>

        <div className="whetherDetailContainer">
            <div className="tempcontainer">
                <h1 className='temperature'> 
                    {whetherData.temperature} °C 
                </h1>       
                <h3 className='location'>
                    {whetherData.location}
                </h3>
        </div>

        <div className="otherDetails " >
            <div className="humidityContainer">
                <img src={humidIcon} className="humidity" /> 
                <div className="humidityDetails">
                    <p className='humidityPercentage'>{whetherData.humidity}%</p>
                    <span>Humidity</span>
                </div>   
            </div>
            <div className="windSpeedContainer">
                <img src={windyIcon} className="windSpeed" />
                <div className="windSpeedDetails">
                    <p className='windSpeed'>{whetherData.windSpeed}  km/hr</p>
                    <span>Wind Speed</span>
                </div>
            </div>
        </div>

    </div>
    </div>
    </>
    )
}
export default Whether;
