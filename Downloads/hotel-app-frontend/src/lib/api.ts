const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || ''
const GROQ_PROXY = import.meta.env.VITE_GROQ_PROXY_URL || '/api/groq-proxy'

export async function groqChat(messages:{role:'system'|'user'|'assistant', content:string}[]) {
  try {
    const r = await fetch(GROQ_PROXY, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages })
    })
    if (!r.ok) throw new Error(await r.text())
    const data = await r.json()
    return data.choices?.[0]?.message?.content || ''
  } catch (e:any) {
    console.error('Groq proxy error', e)
    return 'Concierge chat is currently unavailable. Please try again after deploying the Vercel function.'
  }
}

// Generic helper to call your backend (to be implemented later)
export async function api(path:string, opts: RequestInit = {}){
  if (!BACKEND_URL) {
    console.warn('VITE_BACKEND_URL not set; using mock response for', path)
    return { ok: true, json: async () => ({ mock: true }) }
  }
  return fetch(`${BACKEND_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(opts.headers||{}) },
    ...opts
  })
}