import { FORMSPREE_ID, TO_NAME, FROM_NAME } from './config.js'

// Sends the chosen date/time to Formspree, which emails every address
// set up on the form in the Formspree dashboard (see README).
export async function sendBooking({ dateLabel, timeLabel, dateISO, time24 }) {
  if (!FORMSPREE_ID || FORMSPREE_ID === 'YOUR_FORM_ID') {
    console.info('[invite] No Formspree ID set, skipping email.', { dateLabel, timeLabel })
    return
  }

  const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `🎬 Movie date confirmed: ${dateLabel} at ${timeLabel}`,
      message: `${TO_NAME} said YES to a movie with ${FROM_NAME}! See you on ${dateLabel} at ${timeLabel}.`,
      date: dateLabel,
      time: timeLabel,
      date_iso: dateISO,
      time_24h: time24,
    }),
  })

  if (!res.ok) throw new Error(`Formspree responded ${res.status}`)
}
