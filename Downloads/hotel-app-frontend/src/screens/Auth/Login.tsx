import { useState } from 'react'
import { useAuth } from '../../hooks/useAuth'

export function Login(){
  const { login } = useAuth()
  const [role, setRole] = useState<'customer'|'admin'|'superadmin'>('customer')
  const [room, setRoom] = useState('101')
  const [name, setName] = useState('Guest')

  function doLogin(e: React.FormEvent){
    e.preventDefault()
    login({ id: crypto.randomUUID(), name, role, roomNumber: role==='customer' ? room : undefined })
  }

  return (
    <div className="min-h-screen grid place-items-center p-6 bg-gray-50">
      <form onSubmit={doLogin} className="card w-full max-w-md">
        <div className="text-center mb-4">
          <h1 className="text-2xl font-semibold">Sign In</h1>
          <p className="text-gray-500 text-sm">Demo login (no backend yet)</p>
        </div>
        <div className="grid gap-3">
          <div>
            <div className="label">Your Name</div>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} />
          </div>
          <div>
            <div className="label">Role</div>
            <select className="input" value={role} onChange={e=>setRole(e.target.value as any)}>
              <option value="customer">Customer</option>
              <option value="admin">Admin</option>
              <option value="superadmin">Super Admin</option>
            </select>
          </div>
          {role==='customer' && (
            <div>
              <div className="label">Room Number</div>
              <input className="input" value={room} onChange={e=>setRoom(e.target.value)} />
            </div>
          )}
          <button className="btn mt-2" type="submit">Continue</button>
        </div>
      </form>
    </div>
  )
}