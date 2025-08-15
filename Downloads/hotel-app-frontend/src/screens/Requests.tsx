import { useEffect, useState } from 'react'
import { getSocket } from '../lib/socket'

type ServiceRequest = { id:string, title:string, status:'pending'|'in_progress'|'completed' }

export function Requests(){
  const [requests, setRequests] = useState<ServiceRequest[]>([
    { id:'1', title:'Room Cleaning', status:'pending' },
    { id:'2', title:'Food Order #8421', status:'in_progress' }
  ])

  useEffect(() => {
    const socket = getSocket()
    if (!socket) return
    socket.on('service_status', (update:{id:string,status:ServiceRequest['status']}) => {
      setRequests(prev => prev.map(r => r.id===update.id ? {...r, status:update.status} : r))
    })
    return () => { socket?.off('service_status') }
  }, [])

  return (
    <div className="max-w-xl mx-auto p-5 space-y-3">
      {requests.map(r => (
        <div key={r.id} className="card flex items-center justify-between">
          <div>
            <div className="font-medium">{r.title}</div>
            <div className="text-sm text-gray-500 capitalize">{r.status.replace('_',' ')}</div>
          </div>
          <span className={badgeClass(r.status)}>{r.status}</span>
        </div>
      ))}
      {requests.length===0 && <div className="text-center text-gray-500 mt-10">No service requests yet.</div>}
    </div>
  )
}

function badgeClass(s:ServiceRequest['status']){
  const base = "px-3 py-1 rounded-full text-xs capitalize"
  if (s==='pending') return base + " bg-yellow-100 text-yellow-700"
  if (s==='in_progress') return base + " bg-blue-100 text-blue-700"
  return base + " bg-green-100 text-green-700"
}