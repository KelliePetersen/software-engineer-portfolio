import MoonIcon from './icons/MoonIcon'
import SunIcon from './icons/SunIcon'

function Header({ theme, toggleTheme, onLogoClick }) {
  return (
    <header className="header">
      <button
        className="header-logo"
        onClick={onLogoClick}
        aria-label="Change the background"
        data-magnetic="0.35"
        data-magnetic-reach="40"
      >
        <span className="header-logo-k">K</span>
        <span className="header-logo-dot">.</span>
      </button>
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
