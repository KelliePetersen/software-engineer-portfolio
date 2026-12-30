import './App.css'
import HomePage from './components/HomePage'
import ContactPage from './components/ContactPage'
import useTheme from './hooks/useTheme'
import useCursor from './hooks/useCursor'
import useMagnetic from './hooks/useMagnetic'
import usePage from './hooks/usePage'

function App({ initialPage }) {
  const { theme, toggleTheme } = useTheme()
  useCursor()
  useMagnetic()
  const { page, navigate } = usePage(initialPage)

  return (
    <div className="app">
      {page === 'contact' ? (
        <ContactPage
          theme={theme}
          toggleTheme={toggleTheme}
          navigate={navigate}
        />
      ) : (
        <HomePage theme={theme} toggleTheme={toggleTheme} navigate={navigate} />
      )}
    </div>
  )
}

export default App
