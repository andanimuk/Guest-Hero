import logo from '../assets/logo.svg'

export function Splash(){
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-brand-50 to-white">
      <div className="text-center animate-fade-in">
        <img src={logo} className="mx-auto w-28 h-28 mb-6" />
        <h1 className="text-3xl font-bold text-brand-800">Azure Sands Hotel</h1>
        <p className="text-gray-500 mt-2">Rest easy. We handle the rest.</p>
      </div>
    </div>
  )
}