import { YES_GIF } from '../config.js'

export default function Confirmed({ booking }) {
  return (
    <section className="card fade-up">
      <img className="gif" src={YES_GIF} alt="A happy little animation" />
      <p className="confirmed-tag">✓ Date confirmed</p>
      <p className="confirmed-when">
        {booking.dateLabel}
        <br />
        {booking.timeLabel}
      </p>
      <h1 className="title">Thank you! See you there!</h1>
    </section>
  )
}
