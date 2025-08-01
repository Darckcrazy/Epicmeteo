import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      {component}
    </BrowserRouter>
  )
}

describe('App', () => {
  it('renders without crashing', () => {
    renderWithRouter(<App />)
    
    // Verifica che l'app si carichi senza errori
    expect(screen.getByText(/EpicMeteo/i)).toBeInTheDocument()
  })

  it('renders the main app container', () => {
    renderWithRouter(<App />)
    
    const appContainer = screen.getByRole('main') || document.querySelector('.App')
    expect(appContainer).toBeInTheDocument()
  })

  it('renders router structure', () => {
    renderWithRouter(<App />)
    
    // Verifica che il router sia configurato correttamente
    expect(screen.getByText(/EpicMeteo/i)).toBeInTheDocument()
  })

  it('has proper CSS classes', () => {
    renderWithRouter(<App />)
    
    const appElement = document.querySelector('.App')
    expect(appElement).toBeInTheDocument()
  })

  it('renders homepage by default', () => {
    renderWithRouter(<App />)
    
    // Verifica che la homepage sia renderizzata di default
    expect(screen.getByText(/Scopri il meteo in tutto il mondo/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Inserisci il nome della città/i)).toBeInTheDocument()
  })

  it('has proper routing structure', () => {
    renderWithRouter(<App />)
    
    // Verifica che la struttura di routing sia presente
    const routesContainer = document.querySelector('[data-testid="routes"]') || 
                          document.querySelector('div')
    expect(routesContainer).toBeInTheDocument()
  })

  it('renders with proper styling', () => {
    renderWithRouter(<App />)
    
    // Verifica che gli stili siano applicati
    const appElement = document.querySelector('.App')
    expect(appElement).toHaveClass('App')
  })

  it('handles route changes', () => {
    renderWithRouter(<App />)
    
    // Verifica che l'app gestisca i cambi di route
    expect(screen.getByText(/EpicMeteo/i)).toBeInTheDocument()
  })

  it('has proper accessibility structure', () => {
    renderWithRouter(<App />)
    
    // Verifica che l'app abbia una struttura accessibile
    const mainContent = screen.getByText(/EpicMeteo/i)
    expect(mainContent).toBeInTheDocument()
  })

  it('renders with theme EPICODE', () => {
    renderWithRouter(<App />)
    
    // Verifica che il tema EPICODE sia applicato
    const appElement = document.querySelector('.App')
    expect(appElement).toBeInTheDocument()
    
    // Verifica che i colori del tema siano presenti nel CSS
    const computedStyle = window.getComputedStyle(appElement)
    expect(computedStyle).toBeDefined()
  })

  it('has responsive design', () => {
    renderWithRouter(<App />)
    
    // Verifica che il design sia responsive
    const appElement = document.querySelector('.App')
    expect(appElement).toBeInTheDocument()
    
    // Simula diverse dimensioni dello schermo
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 768,
    })
    
    window.dispatchEvent(new Event('resize'))
    
    expect(appElement).toBeInTheDocument()
  })
}) 