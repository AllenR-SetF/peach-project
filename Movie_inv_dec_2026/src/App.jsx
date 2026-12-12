import { useState } from 'react'
import Envelope from './components/Envelope.jsx'
import InviteCard from './components/InviteCard.jsx'
import DatePicker from './components/DatePicker.jsx'
import Confirmed from './components/Confirmed.jsx'
import Declined from './components/Declined.jsx'

// screens: envelope -> invite -> (pick -> confirmed) | declined
export default function App() {
  const [screen, setScreen] = useState('envelope')
  const [booking, setBooking] = useState(null)

  return (
    <main className="stage">
      {screen === 'envelope' && <Envelope onOpened={() => setScreen('invite')} />}

      {screen === 'invite' && (
        <InviteCard onYes={() => setScreen('pick')} onNo={() => setScreen('declined')} />
      )}

      {screen === 'pick' && (
        <DatePicker
          onBack={() => setScreen('invite')}
          onConfirmed={(b) => {
            setBooking(b)
            setScreen('confirmed')
          }}
        />
      )}

      {screen === 'confirmed' && booking && <Confirmed booking={booking} />}

      {screen === 'declined' && <Declined onBack={() => setScreen('invite')} />}
    </main>
  )
}
