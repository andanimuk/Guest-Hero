import { initializeApp } from 'firebase/app'
import { getMessaging, getToken, onMessage, isSupported } from 'firebase/messaging'

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY
}

let cachedToken: string | null = null

export async function initPush(){
  if (!await isSupported()) return { supported: false }
  const app = initializeApp(config)
  const messaging = getMessaging(app)
  try {
    const token = await getToken(messaging, { vapidKey: config.vapidKey })
    cachedToken = token || null
    onMessage(messaging, (payload) => {
      console.log('Foreground push', payload)
    })
    return { supported: true, token: cachedToken }
  } catch (e){
    console.warn('Push init failed', e)
    return { supported: true, token: null, error: String(e) }
  }
}

export function getPushToken(){
  return cachedToken
}