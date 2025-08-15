import { useState } from 'react'
import { ConciergeChat } from '../components/ConciergeChat'

type MenuItem = { id:string, name:string, price:number }
const MENU: MenuItem[] = [
  { id: 'p1', name: 'Margherita Pizza', price: 120 },
  { id: 'p2', name: 'Club Sandwich', price: 95 },
  { id: 'p3', name: 'Caesar Salad', price: 85 },
  { id: 'p4', name: 'Espresso', price: 35 },
]

export function Services(){
  const [cart, setCart] = useState<Record<string, number>>({})
  const [amenity, setAmenity] = useState('Spa')
  const [amenityTime, setAmenityTime] = useState('18:00')
  const [restaurantTime, setRestaurantTime] = useState('19:00')
  const [laundryPickup, setLaundryPickup] = useState('17:00')
  const [laundryDelivery, setLaundryDelivery] = useState('11:00')

  const total = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU.find(m => m.id === id)
    return sum + (item ? item.price * qty : 0)
  }, 0)

  function addToCart(id:string){
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }))
  }
  function checkout(){
    alert('Order placed! (wired to backend later)')
    setCart({})
  }

  function requestAmenity(){
    alert(`Amenity booked: ${amenity} at ${amenityTime}`)
  }
  function reserveRestaurant(){
    alert(`Restaurant reservation at ${restaurantTime}`)
  }
  function requestLaundry(){
    alert(`Laundry pickup ${laundryPickup}, delivery ${laundryDelivery}`)
  }

  return (
    <div className="max-w-xl mx-auto p-5 space-y-5">
      <div className="card">
        <h2 className="font-semibold text-lg mb-3">Amenities Booking</h2>
        <div className="grid grid-cols-2 gap-3">
          <select className="input" value={amenity} onChange={e=>setAmenity(e.target.value)}>
            <option>Spa</option><option>Gym</option><option>Pool Cabana</option><option>Tennis Court</option>
          </select>
          <input className="input" type="time" value={amenityTime} onChange={e=>setAmenityTime(e.target.value)} />
        </div>
        <button className="btn mt-3" onClick={requestAmenity}>Book Amenity</button>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-3">Food Ordering & Room Service</h2>
        <div className="grid gap-3">
          {MENU.map(m => (
            <div key={m.id} className="flex items-center justify-between bg-gray-50 rounded-2xl p-3">
              <div className="font-medium">{m.name}</div>
              <div className="flex items-center gap-3">
                <div className="text-gray-600">R{m.price}</div>
                <button className="btn" onClick={()=>addToCart(m.id)}>Add</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="text-gray-600">Total: <span className="font-semibold">R{total}</span></div>
          <button className="btn" onClick={checkout} disabled={total===0}>Checkout</button>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-3">Concierge</h2>
        <ConciergeChat embedded />
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-3">Restaurant Reservation</h2>
        <div className="grid grid-cols-2 gap-3">
          <input type="time" className="input" value={restaurantTime} onChange={e=>setRestaurantTime(e.target.value)} />
          <button className="btn" onClick={reserveRestaurant}>Reserve</button>
        </div>
      </div>

      <div className="card">
        <h2 className="font-semibold text-lg mb-3">Laundry Service</h2>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="label">Pickup</div>
            <input type="time" className="input" value={laundryPickup} onChange={e=>setLaundryPickup(e.target.value)} />
          </div>
          <div>
            <div className="label">Delivery</div>
            <input type="time" className="input" value={laundryDelivery} onChange={e=>setLaundryDelivery(e.target.value)} />
          </div>
        </div>
        <button className="btn mt-3" onClick={requestLaundry}>Request Laundry</button>
      </div>
    </div>
  )
}