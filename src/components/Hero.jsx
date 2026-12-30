import { useRef } from 'react'
import Contact from './Contact'
import WaveText from './WaveText'
import useLetterProximity from '../hooks/useLetterProximity'
import ExternalLinkIcon from './icons/ExternalLinkIcon'
import { yearsOfExperience } from '../experience'

function Hero({ onSpawnCircle, onSpawnParenthesis }) {
  const experience = yearsOfExperience()
  const titleRef = useRef(null)
  useLetterProximity(titleRef)

  return (
    <div className="hero">
      <div className="hero-wrapper">
        <button
          className="hero-badge-btn"
          onClick={onSpawnCircle}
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
              aria-label="Spawn a falling parantheses"
            >
              Clojure
            </button>
            .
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
              data-cursor="cubiko"
            >
              Cubiko
              <ExternalLinkIcon />
            </a>
          </div>
        </div>
      </div>
      <Contact />
    </div>
  )
}

export default Hero
