import { useRef, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Footer from './components/Footer'
import MatterBackground from './components/MatterBackground'
import AnimatedBackground from './components/AnimatedBackground'
import useTheme from './hooks/useTheme'
import useCursor from './hooks/useCursor'
import useMagnetic from './hooks/useMagnetic'

function App() {
  const { theme, toggleTheme } = useTheme()
  useCursor()
  useMagnetic()
  const matterRef = useRef(null)
  const [background, setBackground] = useState('dots')

  // The logo swaps the background and clears away matter.js shapes
  function handleLogoClick() {
    setBackground((current) => (current === 'dots' ? 'topography' : 'dots'))
    matterRef.current?.clear()
  }

  function handleSpawnCircle() {
    matterRef.current?.spawnCircle()
  }

  function handleSpawnParenthesis() {
    matterRef.current?.spawnParenthesis()
  }

  return (
    <div className="app">
      <AnimatedBackground variant={background} />
      <MatterBackground ref={matterRef} />
      <div className="wrapper">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onLogoClick={handleLogoClick}
        />
        <Hero
          onSpawnCircle={handleSpawnCircle}
          onSpawnParenthesis={handleSpawnParenthesis}
        />
        <Footer />
      </div>
    </div>
  )
}

export default App
