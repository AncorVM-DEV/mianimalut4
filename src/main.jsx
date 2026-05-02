import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Appgrid from './Appgrid.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Appgrid />
  </StrictMode>,
)