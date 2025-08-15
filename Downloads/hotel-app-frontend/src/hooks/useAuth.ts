import { useEffect, useState } from 'react'

export type Role = 'customer'|'admin'|'superadmin'

type User = {
  id: string
  name: string
  role: Role
  roomNumber?: string
}

function readUser(): User | null {
  const raw = localStorage.getItem('hotel_user')
  return raw ? JSON.parse(raw) : null
}

export function useAuth(){
  const [user, setUser] = useState<User | null>(readUser())

  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === 'hotel_user') setUser(readUser())
    }
    window.addEventListener('storage', handler)
    return () => window.removeEventListener('storage', handler)
  }, [])

  function login(u: User){
    localStorage.setItem('hotel_user', JSON.stringify(u))
    setUser(u)
  }
  function logout(){
    localStorage.removeItem('hotel_user')
    setUser(null)
  }

  return { user, login, logout }
}