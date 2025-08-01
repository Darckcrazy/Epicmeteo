import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import weatherService from '../services/weatherService';
import './WeatherDetail.css';

const WeatherDetail = () => {
  const { city } = useParams();
  const navigate = useNavigate();
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeatherData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const [currentData, forecastData] = await Promise.all([
          weatherService.getCurrentWeather(city),
          weatherService.getForecast(city)
        ]);
        
        setCurrentWeather(currentData);
        setForecast(forecastData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (city) {
      fetchWeatherData();
    }
  }, [city]);

  const handleBackToHome = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="weather-detail loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Caricamento meteo...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-detail error">
        <div className="error-container">
          <h2>❌ Errore</h2>
          <p>{error}</p>
          <button onClick={handleBackToHome} className="back-button">
            ← Torna alla Home
          </button>
        </div>
      </div>
    );
  }

  if (!currentWeather || !forecast) {
    return (
      <div className="weather-detail error">
        <div className="error-container">
          <h2>❌ Città non trovata</h2>
          <p>Non è stato possibile trovare il meteo per "{city}"</p>
          <button onClick={handleBackToHome} className="back-button">
            ← Torna alla Home
          </button>
        </div>
      </div>
    );
  }

  // Raggruppa le previsioni per giorno
  const dailyForecasts = forecast.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(item);
    return acc;
  }, {});

  // Prendi solo i primi 5 giorni
  const fiveDayForecast = Object.entries(dailyForecasts)
    .slice(0, 5)
    .map(([date, items]) => ({
      date: new Date(date),
      items: items
    }));

  return (
    <div className="weather-detail">
      <div className="weather-container">
        <button onClick={handleBackToHome} className="back-button">
          ← Torna alla Home
        </button>
        
        <div className="current-weather">
          <h1 className="city-name">{currentWeather.name}</h1>
          <div className="weather-main">
            <img 
              src={weatherService.getWeatherIcon(currentWeather.weather[0].icon)}
              alt={currentWeather.weather[0].description}
              className="weather-icon"
            />
            <div className="temperature">
              <span className="temp-value">{Math.round(currentWeather.main.temp)}°C</span>
              <span className="temp-feels-like">
                Percepita: {Math.round(currentWeather.main.feels_like)}°C
              </span>
            </div>
          </div>
          
          <div className="weather-description">
            {currentWeather.weather[0].description}
          </div>
          
          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-label">Umidità</span>
              <span className="detail-value">{currentWeather.main.humidity}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Vento</span>
              <span className="detail-value">{Math.round(currentWeather.wind.speed)} km/h</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Pressione</span>
              <span className="detail-value">{currentWeather.main.pressure} hPa</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Visibilità</span>
              <span className="detail-value">{currentWeather.visibility / 1000} km</span>
            </div>
          </div>
        </div>

        <div className="forecast-section">
          <h2>Previsioni 5 Giorni</h2>
          <div className="forecast-grid">
            {fiveDayForecast.map((day, index) => {
              const dayData = day.items[Math.floor(day.items.length / 2)]; // Prendi il dato di mezzogiorno
              return (
                <div key={index} className="forecast-day">
                  <div className="forecast-date">
                    {weatherService.formatDate(dayData.dt)}
                  </div>
                  <img 
                    src={weatherService.getWeatherIcon(dayData.weather[0].icon)}
                    alt={dayData.weather[0].description}
                    className="forecast-icon"
                  />
                  <div className="forecast-temp">
                    <span className="max-temp">{Math.round(dayData.main.temp_max)}°</span>
                    <span className="min-temp">{Math.round(dayData.main.temp_min)}°</span>
                  </div>
                  <div className="forecast-description">
                    {dayData.weather[0].description}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetail; 