import { Route, Routes, useLocation, Link, Navigate } from 'react-router-dom'
import { Home } from './screens/Home'
import { Services } from './screens/Services'
import { Requests } from './screens/Requests'
import { Account } from './screens/Account'
import { Splash } from './screens/Splash'
import { Login } from './screens/Auth/Login'
import { ConciergeChat } from './components/ConciergeChat'
import { Wifi, HomeIcon, ListChecks, User2, Bot } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAuth } from './hooks/useAuth'

export default function App() {
  const location = useLocation()
  const { user } = useAuth()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 1200)
    return () => clearTimeout(t)
  }, [])

  if (showSplash) return <Splash />

  if (!user && location.pathname !== '/login') {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="pb-20 min-h-screen">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/requests" element={<Requests />} />
        <Route path="/account" element={<Account />} />
        <Route path="/chat" element={<ConciergeChat embedded={false} />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      {user && <nav className="tabbar">
        <div className="max-w-xl mx-auto px-6">
          <div className="grid grid-cols-5 gap-2">
            <Tab to="/" label="Home"><HomeIcon size={22}/></Tab>
            <Tab to="/services" label="Services"><Wifi size={22}/></Tab>
            <Tab to="/requests" label="Requests"><ListChecks size={22}/></Tab>
            <Tab to="/account" label="Account"><User2 size={22}/></Tab>
            <Tab to="/chat" label="Concierge"><Bot size={22}/></Tab>
          </div>
        </div>
      </nav>}
    </div>
  )
}

function Tab({ to, label, children }:{to:string,label:string,children:any}){
  const loc = useLocation()
  const active = loc.pathname === to
  return (
    <Link to={to} className={`flex flex-col items-center gap-1 py-2 rounded-2xl ${active ? 'text-brand-700 font-semibold' : 'text-gray-500'}`}>
      <div className={`p-2 rounded-2xl ${active ? 'bg-brand-100' : 'bg-gray-100'}`}>{children}</div>
      <span className="text-xs">{label}</span>
    </Link>
  )
}