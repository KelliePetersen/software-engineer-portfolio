import MoonIcon from './icons/MoonIcon'
import SunIcon from './icons/SunIcon'

function Header({ theme, toggleTheme, onLogoClick }) {
  return (
    <header className="header">
      <a
        className="header-logo"
        href="/"
        onClick={onLogoClick}
        aria-label="Home"
        data-magnetic="0.35"
        data-magnetic-reach="40"
      >
        <span className="header-logo-k">K</span>
        <span className="header-logo-dot">.</span>
      </a>
      <div className="header-actions">
        <button
          className="theme-toggle"
          data-magnetic="0.35"
          data-magnetic-reach="40"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-pressed={theme === 'dark'}
        >
          {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </header>
  )
}

export default Header
