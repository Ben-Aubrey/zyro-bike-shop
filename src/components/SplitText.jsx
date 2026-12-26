export default function SplitText({ text, className = '' }) {
  const words = text.split(' ')

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
          {[...word].map((char, charIndex) => (
            <span key={`${char}-${charIndex}`} className="anim-char">
              {char}
            </span>
          ))}
          {wordIndex < words.length - 1 && <span className="anim-char">&nbsp;</span>}
        </span>
      ))}
    </span>
  )
}
