import axios from "axios";

// API Key di OpenWeatherMap - in produzione dovrebbe essere in variabili d'ambiente
const API_KEY = "9c5ae8aaf755d64a7466ffbbd290cc11";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

const weatherService = {
  // Ottiene il meteo attuale per una città
  async getCurrentWeather(city) {
    try {
      const response = await axios.get(`${BASE_URL}/weather`, {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
          lang: "it",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Errore API:", error.response?.data || error.message);
      if (error.response?.status === 401) {
        throw new Error(
          "API Key non valida. Configura la tua API key in src/services/weatherService.js"
        );
      } else if (error.response?.status === 404) {
        throw new Error(
          `Città "${city}" non trovata. Verifica il nome della città.`
        );
      } else {
        throw new Error(
          "Errore nel recupero del meteo attuale. Verifica la connessione internet."
        );
      }
    }
  },

  // Ottiene le previsioni per 5 giorni
  async getForecast(city) {
    try {
      const response = await axios.get(`${BASE_URL}/forecast`, {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
          lang: "it",
        },
      });
      return response.data;
    } catch (error) {
      console.error("Errore API:", error.response?.data || error.message);
      if (error.response?.status === 401) {
        throw new Error(
          "API Key non valida. Configura la tua API key in src/services/weatherService.js"
        );
      } else if (error.response?.status === 404) {
        throw new Error(
          `Città "${city}" non trovata. Verifica il nome della città.`
        );
      } else {
        throw new Error(
          "Errore nel recupero delle previsioni. Verifica la connessione internet."
        );
      }
    }
  },

  // Funzione helper per ottenere icona del meteo
  getWeatherIcon(iconCode) {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  },

  // Funzione helper per formattare la data
  formatDate(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("it-IT", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  },

  // Funzione helper per formattare l'ora
  formatTime(timestamp) {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString("it-IT", {
      hour: "2-digit",
      minute: "2-digit",
    });
  },
};

export default weatherService;
