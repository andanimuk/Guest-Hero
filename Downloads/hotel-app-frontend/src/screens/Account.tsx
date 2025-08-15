import { useAuth } from '../hooks/useAuth'
import { initPush, getPushToken } from '../lib/fcm'
import { useState } from 'react'

export function Account(){
  const { user, logout } = useAuth()
  const [card, setCard] = useState({ name:'', number:'', exp:'', cvc:''})
  const [pushToken, setPushToken] = useState<string | null>(null)

  async function enablePush(){
    const res = await initPush()
    if (res.token) setPushToken(res.token)
    alert(res.token ? 'Push enabled' : 'Push not enabled')
  }

  return (
    <div className="max-w-xl mx-auto p-5 space-y-5">
      <div className="card">
        <h2 className="font-semibold text-lg mb-2">Room Details</h2>
        <div className="grid grid-cols-2 gap-3">
          <div><div className="label">Room</div><div className="font-medium">{user?.roomNumber || '—'}</div></div>
          <div><div className="label">Check-in</div><div className="font-medium">2025-08-15</div></div>
          <div><div className="label">Check-out</div><div className="font-medium">2025-08-18</div></div>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-2">Payment Cards</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <input className="input" placeholder="Name on Card" value={card.name} onChange={e=>setCard({...card,name:e.target.value})}/>
          <input className="input" placeholder="Card Number" value={card.number} onChange={e=>setCard({...card,number:e.target.value})}/>
          <input className="input" placeholder="MM/YY" value={card.exp} onChange={e=>setCard({...card,exp:e.target.value})}/>
          <input className="input" placeholder="CVC" value={card.cvc} onChange={e=>setCard({...card,cvc:e.target.value})}/>
        </div>
        <button className="btn mt-3" onClick={()=>alert('Card saved (demo only)')}>Save Card</button>
        <p className="text-xs text-gray-500 mt-2">Demo only — do not enter real card details.</p>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-2">Feedback</h2>
        <textarea className="input h-28" placeholder="Tell us about your stay..." />
        <button className="btn mt-3" onClick={()=>alert('Feedback sent!')}>Submit</button>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-2">About Us</h2>
        <p className="text-gray-600">Azure Sands Hotel — modern comfort by the coast.</p>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-2">Notifications</h2>
        <button className="btn" onClick={enablePush}>Enable Push</button>
        {pushToken && <div className="mt-2 text-xs break-all">Token: {getPushToken()}</div>}
      </div>

      <button className="btn w-full" onClick={logout}>Logout</button>
    </div>
  )
}