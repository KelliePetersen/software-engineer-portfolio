import AnimatedBackground from './AnimatedBackground'
import Header from './Header'
import HouseIcon from './icons/HouseIcon'
import { navigateOnClick } from '../hooks/usePage'

function NotFoundPage({ theme, toggleTheme, navigate }) {
  return (
    <>
      <AnimatedBackground variant="topography" />
      <div className="not-found-page">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onLogoClick={navigateOnClick(navigate, 'home')}
        />
        <div className="not-found-pin" aria-hidden="true">
          <span>You are here</span>
        </div>
        <main className="not-found-main">
          <div>
            <p className="not-found-eyebrow">Error 404</p>
            <h1 className="not-found-title" tabIndex={-1} data-page-focus>
              Lost?
            </h1>
            <p className="not-found-desc">
              This page isn&apos;t on the map. It may have moved, or never
              existed.
            </p>
            <a
              className="not-found-btn"
              href="/"
              onClick={navigateOnClick(navigate, 'home')}
            >
              <HouseIcon />
              Back home
            </a>
          </div>
        </main>
      </div>
    </>
  )
}

export default NotFoundPage
