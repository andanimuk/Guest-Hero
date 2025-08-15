import { io, Socket } from 'socket.io-client'

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL

let socket: Socket | null = null

export function getSocket(){
  if (!socket && BACKEND_URL){
    socket = io(BACKEND_URL, { transports: ['websocket'] })
  }
  return socket
}