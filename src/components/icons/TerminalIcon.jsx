const TerminalIcon = () => (
  <svg
    className="icon-terminal"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect
      className="icon-terminal-window"
      x="2"
      y="4"
      width="20"
      height="16"
      rx="2"
    />
    <path className="icon-terminal-prompt" d="M6 9l3 3-3 3" pathLength="1" />
    <path className="icon-terminal-cursor" d="M12 15h6" />
  </svg>
)

export default TerminalIcon
