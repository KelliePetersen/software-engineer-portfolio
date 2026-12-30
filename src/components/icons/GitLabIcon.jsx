import { useId } from 'react'

const TANUKI =
  'M22.65 14.39L12 22.13 1.35 14.39a.84.84 0 01-.3-.94l1.22-3.78 2.44-7.51A.42.42 0 014.82 2a.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.49h8.1l2.44-7.49a.42.42 0 01.11-.18.43.43 0 01.58 0 .42.42 0 01.11.18l2.44 7.51 1.22 3.78a.84.84 0 01-.3.94z'

// The shine is clipped to the logo, and the id has to be unique because the icon appears in the footer and the contact dialog
function GitLabIcon() {
  const clipId = useId()

  return (
    <svg
      className="icon-gitlab"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={TANUKI} />
        </clipPath>
      </defs>
      <path d={TANUKI} />
      <g clipPath={`url(#${clipId})`}>
        <polygon className="icon-gitlab-shine" points="-4 0 0 0 -4 24 -8 24" />
      </g>
    </svg>
  )
}

export default GitLabIcon
