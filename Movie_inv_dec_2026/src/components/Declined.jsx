import { NO_GIF } from '../config.js'

export default function Declined({ onBack }) {
  return (
    <section className="card fade-up">
      <img className="gif" src={NO_GIF} alt="A sad little animation" />
      <h1 className="title">Ok, next time then</h1>
      <button type="button" className="text-link" onClick={onBack}>
        Back to the invitation
      </button>
    </section>
  )
}
