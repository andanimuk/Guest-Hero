import { useState } from 'react'
import { groqChat } from '../lib/api'

export function ConciergeChat({ embedded }:{ embedded:boolean }){
  const [messages, setMessages] = useState<{role:'user'|'assistant', content:string}[]>([
    { role:'assistant', content:'Hello! I’m your concierge. How can I assist you today?' }
  ])
  const [input, setInput] = useState('')

  async function send(){
    if (!input.trim()) return
    const newMessages = [...messages, { role:'user', content: input }]
    setMessages(newMessages)
    setInput('')
    const reply = await groqChat([{ role:'system', content:'You are a helpful hotel concierge. Be concise.'}, ...newMessages])
    setMessages([...newMessages, { role:'assistant', content: reply }])
  }

  const box = (
    <div className="card">
      <div className="h-64 overflow-auto space-y-3">
        {messages.map((m,i)=>(
          <div key={i} className={m.role==='assistant'?'text-gray-700':'text-right'}>
            <div className={m.role==='assistant'?'inline-block bg-gray-100 px-3 py-2 rounded-2xl':'inline-block bg-brand-600 text-white px-3 py-2 rounded-2xl'}>
              {m.content}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-3">
        <input className="input" value={input} onChange={e=>setInput(e.target.value)} placeholder="Ask for anything..." onKeyDown={(e)=>e.key==='Enter'&&send()} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  )

  if (embedded) return box
  return <div className="max-w-xl mx-auto p-5">{box}</div>
}