import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import LenisSmoothScroll from './components/LenisSmoothScroll'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LenisSmoothScroll>
        <App />
      </LenisSmoothScroll>
    </BrowserRouter>
  </StrictMode>,
)
