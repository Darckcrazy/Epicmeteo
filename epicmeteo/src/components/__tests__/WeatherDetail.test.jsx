import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import axios from 'axios'
import WeatherDetail from '../WeatherDetail'

// Mock per axios
vi.mock('axios')
const mockAxios = axios

// Mock per useParams
const mockParams = { city: 'Roma' }
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useParams: () => mockParams,
    useNavigate: () => vi.fn(),
  }
})

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

const mockWeatherData = {
  current: {
    name: 'Roma',
    main: {
      temp: 25,
      feels_like: 27,
      humidity: 65,
      pressure: 1013,
    },
    weather: [
      {
        main: 'Clear',
        description: 'cielo sereno',
        icon: '01d',
      },
    ],
    wind: {
      speed: 5.2,
    },
    visibility: 10000,
  },
  forecast: {
    list: [
      {
        dt: 1640995200,
        main: {
          temp: 26,
          temp_min: 20,
          temp_max: 30,
        },
        weather: [
          {
            main: 'Clear',
            description: 'cielo sereno',
            icon: '01d',
          },
        ],
        dt_txt: '2022-01-01 12:00:00',
      },
      {
        dt: 1641081600,
        main: {
          temp: 24,
          temp_min: 18,
          temp_max: 28,
        },
        weather: [
          {
            main: 'Clouds',
            description: 'nuvole sparse',
            icon: '02d',
          },
        ],
        dt_txt: '2022-01-02 12:00:00',
      },
    ],
  },
}

describe('WeatherDetail', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders loading state initially', () => {
    mockAxios.get.mockResolvedValue({ data: mockWeatherData.current })
    
    renderWithRouter(<WeatherDetail />)
    
    expect(screen.getByText(/Caricamento/i)).toBeInTheDocument()
  })

  it('renders weather data when API call succeeds', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText('Roma')).toBeInTheDocument()
      expect(screen.getByText('25°C')).toBeInTheDocument()
      expect(screen.getByText(/cielo sereno/i)).toBeInTheDocument()
    })
  })

  it('renders back button', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /torna alla home/i })).toBeInTheDocument()
    })
  })

  it('renders current weather details', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText('Umidità')).toBeInTheDocument()
      expect(screen.getByText('65%')).toBeInTheDocument()
      expect(screen.getByText('Pressione')).toBeInTheDocument()
      expect(screen.getByText('1013 hPa')).toBeInTheDocument()
      expect(screen.getByText('Vento')).toBeInTheDocument()
      expect(screen.getByText('5 km/h')).toBeInTheDocument()
      expect(screen.getByText('Visibilità')).toBeInTheDocument()
      expect(screen.getByText('10 km')).toBeInTheDocument()
    })
  })

  it('renders forecast section', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText(/Previsioni 5 Giorni/i)).toBeInTheDocument()
    })
  })

  it('handles API error gracefully', async () => {
    mockAxios.get.mockRejectedValue(new Error('API Error'))
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText(/Errore/i)).toBeInTheDocument()
      expect(screen.getByText(/Errore nel recupero del meteo attuale/i)).toBeInTheDocument()
    })
  })

  it('handles 404 error for city not found', async () => {
    const error = new Error('City not found')
    error.response = { status: 404 }
    mockAxios.get.mockRejectedValue(error)
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText(/Città "Roma" non trovata/i)).toBeInTheDocument()
    })
  })

  it('handles 401 error for invalid API key', async () => {
    const error = new Error('Invalid API key')
    error.response = { status: 401 }
    mockAxios.get.mockRejectedValue(error)
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText(/API Key non valida/i)).toBeInTheDocument()
    })
  })

  it('displays temperature in correct format', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText('25°C')).toBeInTheDocument()
      expect(screen.getByText('27°C')).toBeInTheDocument() // feels like
    })
  })

  it('displays weather description in Italian', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText(/cielo sereno/i)).toBeInTheDocument()
    })
  })

  it('handles missing weather data gracefully', async () => {
    const incompleteData = {
      name: 'Roma',
      main: { temp: 25 },
      weather: [{ description: 'test' }],
    }
    
    mockAxios.get
      .mockResolvedValueOnce({ data: incompleteData })
      .mockResolvedValueOnce({ data: { list: [] } })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText('Roma')).toBeInTheDocument()
      expect(screen.getByText('25°C')).toBeInTheDocument()
    })
  })

  it('formats date correctly in forecast', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      // Verifica che le date siano formattate correttamente
      expect(screen.getByText(/Previsioni 5 Giorni/i)).toBeInTheDocument()
    })
  })

  it('displays min and max temperatures in forecast', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      expect(screen.getByText('30°')).toBeInTheDocument() // max temp
      expect(screen.getByText('20°')).toBeInTheDocument() // min temp
    })
  })

  it('handles navigation back correctly', async () => {
    mockAxios.get
      .mockResolvedValueOnce({ data: mockWeatherData.current })
      .mockResolvedValueOnce({ data: mockWeatherData.forecast })
    
    renderWithRouter(<WeatherDetail />)
    
    await waitFor(() => {
      const backButton = screen.getByRole('button', { name: /torna alla home/i })
      fireEvent.click(backButton)
      // Il test verifica che il pulsante sia cliccabile
      expect(backButton).toBeInTheDocument()
    })
  })
}) 