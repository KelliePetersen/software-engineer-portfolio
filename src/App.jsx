import { useRef } from 'react'
import './App.css'
import HomePage from './components/HomePage'
import ContactPage from './components/ContactPage'
import NotFoundPage from './components/NotFoundPage'
import MatterBackground from './components/MatterBackground'
import useTheme from './hooks/useTheme'
import useCursor from './hooks/useCursor'
import useMagnetic from './hooks/useMagnetic'
import usePage from './hooks/usePage'

function App({ initialPage }) {
  const { theme, toggleTheme } = useTheme()
  useCursor()
  useMagnetic()
  const { page, navigate } = usePage(initialPage)
  // Lives above the pages so the shapes are still there after a visit to the contact page
  const matterRef = useRef(null)

  function handleSpawnCircle() {
    matterRef.current?.spawnCircle()
  }

  function handleSpawnParenthesis() {
    matterRef.current?.spawnParenthesis()
  }

  return (
    <div className="app">
      <MatterBackground ref={matterRef} hidden={page !== 'home'} />
      {page === 'contact' ? (
        <ContactPage
          theme={theme}
          toggleTheme={toggleTheme}
          navigate={navigate}
        />
      ) : page === 'notFound' ? (
        <NotFoundPage
          theme={theme}
          toggleTheme={toggleTheme}
          navigate={navigate}
        />
      ) : (
        <HomePage
          theme={theme}
          toggleTheme={toggleTheme}
          navigate={navigate}
          onSpawnCircle={handleSpawnCircle}
          onSpawnParenthesis={handleSpawnParenthesis}
        />
      )}
    </div>
  )
}

export default App
