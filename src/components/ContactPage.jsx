import EmailIcon from './icons/EmailIcon'
import LinkedInIcon from './icons/LinkedInIcon'
import GitHubIcon from './icons/GitHubIcon'
import GitLabIcon from './icons/GitLabIcon'
import TerminalIcon from './icons/TerminalIcon'
import AnimatedBackground from './AnimatedBackground'
import Header from './Header'
import ContactForm from './ContactForm'
import CopyButton from './CopyButton'
import { navigateOnClick } from '../hooks/usePage'

function ContactPage({ theme, toggleTheme, navigate }) {
  return (
    <>
      <AnimatedBackground variant="topography" />
      <div className="contact-page">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          onLogoClick={navigateOnClick(navigate, 'home')}
        />
        <main className="contact-page-main">
          <div className="contact-card">
            <h1 className="contact-title" tabIndex={-1} data-page-focus>
              Get in touch
            </h1>
            <div className="contact-content">
              <div className="contact-text">
                <p className="contact-desc">
                  Message me here directly, or contact me through one of the
                  links below, and I&apos;ll get back to you soon. Thank you!
                </p>
                <div className="contact-email">
                  <a
                    className="contact-link"
                    href="mailto:hello@kelliepetersen.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <EmailIcon />
                    <span>hello@kelliepetersen.com</span>
                  </a>
                  <CopyButton
                    text="hello@kelliepetersen.com"
                    label="Copy email address"
                  />
                </div>
                <a
                  className="contact-link"
                  href="https://www.linkedin.com/in/kelliepetersen/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <LinkedInIcon />
                  <span>linkedin.com/in/kelliepetersen</span>
                </a>
                <a
                  className="contact-link"
                  href="https://www.github.com/kelliepetersen/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitHubIcon />
                  <span>github.com/kelliepetersen</span>
                </a>
                <a
                  className="contact-link"
                  href="https://www.gitlab.com/kelliepetersen/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <GitLabIcon />
                  <span>gitlab.com/kelliepetersen</span>
                </a>
                <a
                  className="contact-link"
                  href="https://kellie.sh/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <TerminalIcon />
                  <span>kellie.sh</span>
                </a>
              </div>
              <ContactForm onClose={() => navigate('home')} />
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

export default ContactPage
