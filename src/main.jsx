import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Folio from './Folio'
const App = location.search === '?classic' ? (await import('./App.jsx')).default : Folio
if(App!==Folio) await import('./index.css')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

