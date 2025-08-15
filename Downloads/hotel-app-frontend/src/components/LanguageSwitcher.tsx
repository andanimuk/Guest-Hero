import i18n from '../lib/i18n'

export function LanguageSwitcher(){
  function setLang(l:string){
    i18n.changeLanguage(l)
  }
  return (
    <div className="flex gap-2">
      <button className="btn" onClick={()=>setLang('en')}>EN</button>
      <button className="btn" onClick={()=>setLang('es')}>ES</button>
    </div>
  )
}