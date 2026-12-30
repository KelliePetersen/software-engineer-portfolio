import Header from './Header'
import Hero from './Hero'
import Footer from './Footer'
import AnimatedBackground from './AnimatedBackground'
import { navigateOnClick } from '../hooks/usePage'

function HomePage({
  theme,
  toggleTheme,
  navigate,
  onSpawnCircle,
  onSpawnParenthesis,
}) {
  return (
    <>
      <AnimatedBackground variant="dots" />
      <div className="wrapper">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onLogoClick={navigateOnClick(navigate, 'home')}
        />
        <Hero
          navigate={navigate}
          onSpawnCircle={onSpawnCircle}
          onSpawnParenthesis={onSpawnParenthesis}
        />
        <Footer />
      </div>
    </>
  )
}

export default HomePage
