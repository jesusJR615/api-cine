import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//Importo primero Bootstrap para que los estilos propios tengan prioridad.
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.min.css";
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
