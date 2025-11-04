// src/components/WeatherMain.jsx

const WeatherMain = ({ icon, temperature, location }) => {
  return (
    <>
      <img src={icon} alt={location} className="weather-icon" />
      <p className="temperature">{temperature}°C</p>
      <p className="location">{location}</p>
    </>
  );
};

export default WeatherMain;
