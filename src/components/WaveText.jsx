// Splits text into letters so they can hop one after another
// Links using it have to carry an aria-label for screen readers or they'll hear letters one at a time
function WaveText({ children }) {
  return (
    <span className="wave-text">
      {[...children].map((char, i) => (
        <span key={i} style={{ '--i': i }}>
          {char}
        </span>
      ))}
    </span>
  )
}

export default WaveText
