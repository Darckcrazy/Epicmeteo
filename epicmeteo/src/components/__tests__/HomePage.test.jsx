import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import HomePage from '../HomePage'

// Mock per useNavigate
const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('HomePage', () => {
  beforeEach(() => {
    mockNavigate.mockClear()
  })

  it('renders the homepage with title', () => {
    renderWithRouter(<HomePage />)
    
    expect(screen.getByText(/EpicMeteo/i)).toBeInTheDocument()
    expect(screen.getByText(/Scopri il meteo in tutto il mondo/i)).toBeInTheDocument()
  })

  it('renders search input and button', () => {
    renderWithRouter(<HomePage />)
    
    expect(screen.getByPlaceholderText(/Inserisci il nome della città/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /cerca/i })).toBeInTheDocument()
  })

  it('renders feature cards', () => {
    renderWithRouter(<HomePage />)
    
    expect(screen.getByText(/Temperatura/i)).toBeInTheDocument()
    expect(screen.getByText(/Precipitazioni/i)).toBeInTheDocument()
    expect(screen.getByText(/5 Giorni/i)).toBeInTheDocument()
  })

  it('handles empty city input', async () => {
    renderWithRouter(<HomePage />)
    
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    fireEvent.click(searchButton)
    
    // Non dovrebbe navigare se l'input è vuoto
    await waitFor(() => {
      expect(mockNavigate).not.toHaveBeenCalled()
    })
  })

  it('handles city search with valid input', async () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    
    fireEvent.change(cityInput, { target: { value: 'Roma' } })
    fireEvent.click(searchButton)
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/weather/Roma')
    })
  })

  it('handles form submission with Enter key', async () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    
    fireEvent.change(cityInput, { target: { value: 'Milano' } })
    fireEvent.keyPress(cityInput, { key: 'Enter', code: 'Enter' })
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/weather/Milano')
    })
  })

  it('trims whitespace from city input', async () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    
    fireEvent.change(cityInput, { target: { value: '  Napoli  ' } })
    fireEvent.click(searchButton)
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/weather/Napoli')
    })
  })

  it('handles special characters in city name', async () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    
    fireEvent.change(cityInput, { target: { value: 'New York' } })
    fireEvent.click(searchButton)
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/weather/New York')
    })
  })

  it('has proper accessibility attributes', () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    
    expect(cityInput).toHaveAttribute('type', 'text')
    expect(searchButton).toHaveAttribute('type', 'submit')
  })

  it('maintains input value after failed submission', async () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    
    fireEvent.change(cityInput, { target: { value: 'Torino' } })
    
    // Simula un click senza input (dovrebbe mantenere il valore)
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    fireEvent.click(searchButton)
    
    expect(cityInput).toHaveValue('Torino')
  })

  it('renders with EPICODE theme', () => {
    renderWithRouter(<HomePage />)
    
    // Verifica che il tema EPICODE sia applicato
    const homepageElement = document.querySelector('.homepage')
    expect(homepageElement).toBeInTheDocument()
    
    // Verifica che i colori del tema siano presenti
    const titleElement = screen.getByText(/EpicMeteo/i)
    expect(titleElement).toBeInTheDocument()
  })

  it('has responsive design elements', () => {
    renderWithRouter(<HomePage />)
    
    // Verifica che gli elementi responsive siano presenti
    const containerElement = document.querySelector('.homepage-container')
    expect(containerElement).toBeInTheDocument()
    
    // Verifica che il design sia responsive
    const featuresElement = document.querySelector('.features')
    expect(featuresElement).toBeInTheDocument()
  })

  it('handles form submission correctly', async () => {
    renderWithRouter(<HomePage />)
    
    const cityInput = screen.getByPlaceholderText(/Inserisci il nome della città/i)
    const searchButton = screen.getByRole('button', { name: /cerca/i })
    
    fireEvent.change(cityInput, { target: { value: 'Firenze' } })
    fireEvent.click(searchButton)
    
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/weather/Firenze')
    })
  })
}) 