import { useRef } from 'react'
import ContactButton from './ContactButton'
import WaveText from './WaveText'
import useLetterHop from '../hooks/useLetterHop'
import ExternalLinkIcon from './icons/ExternalLinkIcon'
import { yearsOfExperience } from '../experience'

function Hero({ navigate, onSpawnCircle, onSpawnParenthesis }) {
  const experience = yearsOfExperience()
  const titleRef = useRef(null)
  useLetterHop(titleRef)

  return (
    <div className="hero">
      <div className="hero-wrapper">
        <button
          className="hero-badge-btn"
          onClick={onSpawnCircle}
          data-magnetic="0.3"
          data-magnetic-reach="40"
          aria-label="Spawn a falling circle to demonstrate my playful side to you"
        >
          SOFTWARE ENGINEER
        </button>
        <p className="hero-tagline">
          {experience}+ Years Crafting Engaging Websites and Applications
        </p>
        <h1 className="hero-title" ref={titleRef} aria-label="Kellie Petersen">
          <WaveText>Kellie</WaveText> <br /> <WaveText>Petersen</WaveText>
        </h1>
        <div className="hero-subheading-wrapper">
          <p className="hero-desc">
            Specialising in React, TypeScript and{' '}
            <button
              className="hero-clojure-btn"
              onClick={onSpawnParenthesis}
              data-magnetic="0.2"
              data-magnetic-reach="20"
              aria-label="Spawn a falling parantheses"
            >
              <span className="hero-clojure-word">Clojure</span>.
            </button>
            <br />
            Interested in working with talented teams and building high-impact
            products that make a difference.
          </p>
          <div className="hero-employment">
            Currently working at&nbsp;
            <a
              className="hero-employment-link"
              href="https://www.cubiko.com.au/"
              target="_blank"
              rel="noreferrer"
              data-magnetic="0.2"
              data-magnetic-reach="20"
              data-cursor="cubiko"
            >
              Cubiko
              <ExternalLinkIcon />
            </a>
          </div>
        </div>
      </div>
      <ContactButton navigate={navigate} />
    </div>
  )
}

export default Hero
