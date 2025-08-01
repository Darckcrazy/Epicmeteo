import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage = () => {
  const [city, setCity] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      navigate(`/weather/${encodeURIComponent(city.trim())}`);
    }
  };

  return (
    <div className="homepage">
      <div className="homepage-container">
        <div className="hero-section">
          <h1 className="title">🌤️ EpicMeteo</h1>
          <p className="subtitle">Scopri il meteo in tutto il mondo</p>
        </div>
        
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-group">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Inserisci il nome della città..."
              className="city-input"
              required
            />
            <button type="submit" className="search-button">
              🔍 Cerca
            </button>
          </div>
        </form>

        <div className="api-notice">
          <p>⚠️ <strong>Importante:</strong> Per utilizzare l'applicazione, devi configurare la tua API key di OpenWeatherMap nel file <code>src/services/weatherService.js</code></p>
          <p>📝 <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">Ottieni la tua API key gratuita qui</a></p>
        </div>

        <div className="features">
          <div className="feature">
            <span className="feature-icon">🌡️</span>
            <h3>Temperatura</h3>
            <p>Informazioni dettagliate sulla temperatura</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🌧️</span>
            <h3>Precipitazioni</h3>
            <p>Previsioni su pioggia e condizioni meteo</p>
          </div>
          <div className="feature">
            <span className="feature-icon">📅</span>
            <h3>5 Giorni</h3>
            <p>Previsioni estese per i prossimi 5 giorni</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage; 