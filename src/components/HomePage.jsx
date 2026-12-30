import { useRef } from 'react'
import Header from './Header'
import Hero from './Hero'
import Footer from './Footer'
import MatterBackground from './MatterBackground'
import AnimatedBackground from './AnimatedBackground'
import { navigateOnClick } from '../hooks/usePage'

function HomePage({ theme, toggleTheme, navigate }) {
  const matterRef = useRef(null)

  function handleSpawnCircle() {
    matterRef.current?.spawnCircle()
  }

  function handleSpawnParenthesis() {
    matterRef.current?.spawnParenthesis()
  }

  return (
    <>
      <AnimatedBackground variant="dots" />
      <MatterBackground ref={matterRef} />
      <div className="wrapper">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onLogoClick={navigateOnClick(navigate, 'home')}
        />
        <Hero
          navigate={navigate}
          onSpawnCircle={handleSpawnCircle}
          onSpawnParenthesis={handleSpawnParenthesis}
        />
        <Footer />
      </div>
    </>
  )
}

export default HomePage
