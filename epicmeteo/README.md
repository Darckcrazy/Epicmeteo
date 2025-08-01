# 🌤️ EpicMeteo - Applicazione Meteo

Un'applicazione React moderna per controllare il meteo in tutto il mondo utilizzando le OpenWeatherMap API.

## 🚀 Funzionalità

- **Homepage**: Interfaccia elegante per inserire il nome della città
- **Meteo Attuale**: Temperatura, umidità, vento, pressione e visibilità
- **Previsioni 5 Giorni**: Dettagliate previsioni per i prossimi 5 giorni
- **Design Responsive**: Ottimizzato per desktop, tablet e mobile
- **Interfaccia Moderna**: UI con gradienti e animazioni fluide

## 🛠️ Tecnologie Utilizzate

- **React 19** - Framework frontend
- **React Router** - Navigazione tra pagine
- **Axios** - Chiamate HTTP alle API
- **CSS3** - Styling moderno con gradienti e animazioni
- **OpenWeatherMap API** - Dati meteo in tempo reale

## 📦 Installazione

1. **Clona il repository**

   ```bash
   git clone <repository-url>
   cd epicmeteo
   ```

2. **Installa le dipendenze**

   ```bash
   npm install
   ```

3. **Configura l'API Key**

   - Vai su [OpenWeatherMap](https://openweathermap.org/api)
   - Registrati e ottieni una API key gratuita
   - Apri il file `src/services/weatherService.js`
   - Sostituisci `YOUR_API_KEY_HERE` con la tua API key

4. **Avvia l'applicazione**

   ```bash
   npm run dev
   ```

5. **Apri nel browser**
   - Vai su `http://localhost:5173`

## 🔧 Configurazione API

Per utilizzare l'applicazione, devi ottenere una API key gratuita da OpenWeatherMap:

1. Vai su [https://openweathermap.org/api](https://openweathermap.org/api)
2. Clicca su "Get API key"
3. Registrati o accedi
4. Copia la tua API key
5. Apri `src/services/weatherService.js`
6. Sostituisci `YOUR_API_KEY_HERE` con la tua chiave

```javascript
const API_KEY = "la_tua_api_key_qui";
```

## 📱 Utilizzo

1. **Homepage**: Inserisci il nome della città nell'input
2. **Cerca**: Clicca su "🔍 Cerca" per ottenere il meteo
3. **Dettagli**: Visualizza meteo attuale e previsioni 5 giorni
4. **Navigazione**: Usa "← Torna alla Home" per tornare indietro

## 🎨 Caratteristiche Design

- **Gradienti Moderni**: Sfondo con gradienti colorati
- **Glassmorphism**: Effetti di vetro smerigliato
- **Animazioni Fluide**: Transizioni e hover effects
- **Responsive Design**: Ottimizzato per tutti i dispositivi
- **Icone Meteo**: Icone dinamiche da OpenWeatherMap

## 📊 Struttura Progetto

```
src/
├── components/
│   ├── HomePage.jsx          # Pagina principale
│   ├── HomePage.css          # Stili homepage
│   ├── WeatherDetail.jsx     # Pagina dettaglio meteo
│   └── WeatherDetail.css     # Stili dettaglio
├── services/
│   └── weatherService.js     # Servizio API meteo
├── App.jsx                   # Componente principale
└── App.css                   # Stili globali
```

## 🌟 Funzionalità Avanzate

- **Gestione Errori**: Messaggi di errore user-friendly
- **Loading States**: Spinner di caricamento
- **Formattazione Date**: Date in italiano
- **Unità Metriche**: Temperature in Celsius
- **Lingua Italiana**: Interfaccia completamente in italiano

## 📄 Licenza

Questo progetto è open source e disponibile sotto licenza MIT.

---

**Buon coding! 🌤️**
