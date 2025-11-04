// src/components/Weather.jsx
import { useCallback, useState } from "react";
import SearchBar from "./SearchBar.jsx";
import WeatherMain from "./WeatherMain.jsx";
import WeatherStats from "./WeatherStats.jsx";

import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/cloud.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import "./Weather.css";

const ICONS_BY_CODE = {
  "01d": clear_icon,
  "01n": clear_icon,
  "02d": cloud_icon,
  "02n": cloud_icon,
  "03d": cloud_icon,
  "03n": cloud_icon,
  "04d": drizzle_icon,
  "04n": drizzle_icon,
  "09d": rain_icon,
  "09n": rain_icon,
  "10d": rain_icon,
  "10n": rain_icon,
  "13d": snow_icon,
  "13n": snow_icon,
};

const getIcon = (code) => ICONS_BY_CODE[code] || clear_icon;

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [status, setStatus] = useState({ loading: false, error: "" });

  const apiKey = import.meta.env.VITE_APP_ID;

  const search = useCallback(
    async (city) => {
      const query = city.trim();
      if (!query) {
        setStatus({ loading: false, error: "Enter a city name." });
        return;
      }
      if (!apiKey) {
        setStatus({
          loading: false,
          error: "Missing API key. Define VITE_APP_ID in your .env.",
        });
        return;
      }

      try {
        setStatus({ loading: true, error: "" });
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          query
        )}&units=metric&appid=${apiKey}`;
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
          setStatus({
            loading: false,
            error: data.message || "City not found.",
          });
          setWeatherData(null);
          return;
        }

        setWeatherData({
          humidity: data.main.humidity,
          windSpeed: data.wind.speed,
          temperature: Math.round(data.main.temp),
          location: data.name,
          icon: getIcon(data.weather[0]?.icon),
        });
        setStatus({ loading: false, error: "" });
      } catch (err) {
        console.error(err);
        setStatus({
          loading: false,
          error: "Could not fetch weather data.",
        });
        setWeatherData(null);
      }
    },
    [apiKey]
  );

  return (
    <div className="weather">
      <SearchBar onSearch={search} />
      {status.error && <p className="error-msg">{status.error}</p>}
      {status.loading && <p className="loading-msg">Loading...</p>}

      {weatherData && !status.loading && (
        <>
          <WeatherMain
            icon={weatherData.icon}
            temperature={weatherData.temperature}
            location={weatherData.location}
          />
          <WeatherStats
            humidity={weatherData.humidity}
            windSpeed={weatherData.windSpeed}
          />
        </>
      )}
    </div>
  );
};

export default Weather;
