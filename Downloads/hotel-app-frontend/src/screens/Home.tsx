import { MapPin, Wifi, Navigation } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export function Home(){
  const { user } = useAuth()
  const room = user?.roomNumber || '—'
  const wifiSsid = import.meta.env.VITE_WIFI_SSID || 'Hotel-WiFi'
  const wifiPass = import.meta.env.VITE_WIFI_PASSWORD || 'Ask Reception'
  const hotelLat = import.meta.env.VITE_HOTEL_LAT || ''
  const hotelLng = import.meta.env.VITE_HOTEL_LNG || ''

  const mapsLink = (query:string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
  const directions = (dest:string) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`

  return (
    <div className="max-w-xl mx-auto p-5 space-y-5">
      <div className="card flex items-center gap-4">
        <div className="p-3 rounded-2xl bg-brand-50"><Wifi /></div>
        <div>
          <div className="text-sm text-gray-500">Room</div>
          <div className="text-xl font-semibold">#{room}</div>
        </div>
        <div className="ml-auto text-right">
          <div className="text-sm text-gray-500">WiFi</div>
          <div className="font-medium">{wifiSsid}</div>
          <div className="text-sm text-gray-500">Password: <span className="font-mono">{wifiPass}</span></div>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="text-brand-600" /><h2 className="font-semibold text-lg">Hotel Map & Directions</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <a className="btn" href={mapsLink('Azure Sands Hotel')} target="_blank">Open Hotel in Maps</a>
          <a className="btn" href={directions('Azure Sands Reception')} target="_blank"><Navigation className="mr-2" size={16}/>Reception</a>
          <a className="btn" href={directions('Azure Sands Gym')} target="_blank"><Navigation className="mr-2" size={16}/>Gym</a>
          <a className="btn" href={directions('Azure Sands Pool')} target="_blank"><Navigation className="mr-2" size={16}/>Pool</a>
        </div>
        {(hotelLat && hotelLng) && (
          <iframe
            className="mt-4 w-full h-52 rounded-2xl"
            src={`https://maps.google.com/maps?q=${hotelLat},${hotelLng}&z=15&output=embed`}
          />
        )}
      </div>
    </div>
  )
}