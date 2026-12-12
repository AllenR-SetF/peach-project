import { useState } from 'react'

export default function Envelope({ onOpened }) {
  const [opening, setOpening] = useState(false)

  const open = () => {
    if (opening) return
    setOpening(true)
    // let the flap + letter animation play before switching screens
    setTimeout(onOpened, 1400)
  }

  return (
    <div className="envelope-wrap">
      <button
        type="button"
        className={`envelope ${opening ? 'is-open' : ''}`}
        onClick={open}
        aria-label="Open the envelope"
      >
        <span className="envelope-back" />
        <span className="envelope-letter" />
        <span className="envelope-front" />
        <span className="envelope-flap" />
        <span className="envelope-seal" aria-hidden="true">♥</span>
      </button>
      <p className={`hint ${opening ? 'is-hidden' : ''}`}>Tap to open</p>
    </div>
  )
}
