import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Cube from './Cube.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Cube />
  </StrictMode>,
)
