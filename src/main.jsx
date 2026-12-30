import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { pageFromPath } from './pages'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App initialPage={pageFromPath(window.location.pathname)} />
  </StrictMode>
)

/* Avoid animating during page load, particularly jarring on dark-mode */
window.addEventListener('load', () => {
  document.documentElement.classList.add('ready')
})
