import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { IntroProvider } from './context/IntroContext.jsx'
import SmoothScrollProvider from './providers/SmoothScrollProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IntroProvider>
      <SmoothScrollProvider>
        <App />
      </SmoothScrollProvider>
    </IntroProvider>
  </StrictMode>,
)
