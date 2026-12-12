import { TO_NAME, FROM_NAME } from '../config.js'

export default function InviteCard({ onYes, onNo }) {
  return (
    <section className="card card-letter fade-up">
      <p className="letter-to">To {TO_NAME},</p>

      <div className="letter-body">
        <div className="icon-movie" aria-hidden="true">🎬</div>
        <h1 className="title">Would you like to watch a movie with me?</h1>
        <p className="subtitle">Samyang's on me</p>

        <div className="btn-row">
          <button type="button" className="btn btn-primary" onClick={onYes}>Yes</button>
          <button type="button" className="btn btn-soft" onClick={onNo}>No</button>
        </div>
      </div>

      <p className="letter-from">From {FROM_NAME}</p>
    </section>
  )
}
