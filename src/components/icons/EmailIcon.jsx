import { useId } from 'react'

function EmailIcon() {
  const clipId = useId()

  return (
    <svg
      className="icon-email"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <polygon points="-6 -12 30 -12 30 7.5 21.6 7.5 12 14 2.4 7.5 -6 7.5" />
        </clipPath>
      </defs>
      <path className="icon-email-flap" d="M2.6 4.6 12 11l9.4-6.4" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <g clipPath={`url(#${clipId})`}>
        <g className="icon-email-letter">
          <rect
            className="icon-email-sheet"
            x="7"
            y="15"
            width="10"
            height="11"
            rx="1"
          />
          <path d="M9.5 18h5M9.5 20.5h3" />
        </g>
      </g>
      <path
        className="icon-email-pocket"
        d="M2.4 7.5 12 14l9.6-6.5"
        pathLength="1"
      />
    </svg>
  )
}

export default EmailIcon
