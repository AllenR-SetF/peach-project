import { useMemo, useState } from 'react'
import { sendBooking } from '../formspree.js'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

// Today's date in Manila, no matter where the site is opened from
function todayInManila() {
  const [y, m, d] = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Manila' }).split('-').map(Number)
  return new Date(y, m - 1, d)
}
const sameDay = (a, b) => a && b && a.toDateString() === b.toDateString()

function buildMonth(year, month) {
  const first = new Date(year, month, 1)
  const start = new Date(year, month, 1 - first.getDay())
  // always 6 rows so the card doesn't jump in height between months
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    return d
  })
}

function formatTime(t) {
  const [h, m] = t.split(':').map(Number)
  const d = new Date()
  d.setHours(h, m)
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
}

export default function DatePicker({ onBack, onConfirmed }) {
  const today = todayInManila()
  const [view, setView] = useState({ y: today.getFullYear(), m: today.getMonth() })
  const [selected, setSelected] = useState(null)
  const [time, setTime] = useState('19:00')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)

  const days = useMemo(() => buildMonth(view.y, view.m), [view])
  const monthLabel = new Date(view.y, view.m).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const atCurrentMonth = view.y === today.getFullYear() && view.m === today.getMonth()

  const shiftMonth = (delta) => {
    const d = new Date(view.y, view.m + delta, 1)
    setView({ y: d.getFullYear(), m: d.getMonth() })
  }

  const confirm = async () => {
    if (!selected) return setError('Pick a day first')
    if (!time) return setError('Pick a time first')

    const booking = {
      dateLabel: selected.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
      timeLabel: formatTime(time),
      dateISO: `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(2, '0')}-${String(selected.getDate()).padStart(2, '0')}`,
      time24: time,
    }

    setSending(true)
    setError('')
    try {
      await sendBooking(booking)
      onConfirmed(booking)
    } catch (e) {
      console.error(e)
      setError("Couldn't send that. Try again.")
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="card calendar fade-up">
      <div className="cal-head">
        <button type="button" className="cal-nav" onClick={() => shiftMonth(-1)} disabled={atCurrentMonth} aria-label="Previous month">‹</button>
        <h2 className="cal-title">{monthLabel}</h2>
        <button type="button" className="cal-nav" onClick={() => shiftMonth(1)} aria-label="Next month">›</button>
      </div>

      <div className="cal-grid cal-weekdays">
        {WEEKDAYS.map((w, i) => <span key={i}>{w}</span>)}
      </div>

      <div className="cal-grid">
        {days.map((d) => {
          const outside = d.getMonth() !== view.m
          const past = d < today
          const isToday = sameDay(d, today)
          const isSel = sameDay(d, selected)
          const cls = ['cal-day', outside && 'is-outside', past && 'is-past', isToday && 'is-today', isSel && 'is-selected']
            .filter(Boolean).join(' ')
          return (
            <button
              type="button"
              key={d.toISOString()}
              className={cls}
              disabled={past || outside}
              onClick={() => { setSelected(d); setError('') }}
              aria-label={d.toDateString()}
              aria-pressed={isSel}
            >
              {d.getDate()}
            </button>
          )
        })}
      </div>

      <label className="time-row">
        <span>What time?</span>
        <input type="time" value={time} onChange={(e) => { setTime(e.target.value); setError('') }} />
      </label>

      {error && <p className="error" role="alert">{error}</p>}

      <button type="button" className="btn btn-primary btn-wide" onClick={confirm} disabled={sending}>
        {sending ? 'Sending…' : 'Set'}
      </button>
      <button type="button" className="text-link" onClick={onBack}>Back</button>
    </section>
  )
}
