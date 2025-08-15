import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      'Hotel App': 'Hotel App',
      'Welcome': 'Welcome',
      'Room': 'Room',
      'WiFi': 'WiFi',
      'Services': 'Services',
      'Requests': 'Requests',
      'Account': 'Account',
      'Concierge': 'Concierge',
      'Add to Cart': 'Add to Cart',
      'Checkout': 'Checkout',
      'Submit': 'Submit',
      'Reservation': 'Reservation'
    }
  },
  es: {
    translation: {
      'Hotel App': 'Hotel App',
      'Welcome': 'Bienvenido',
      'Room': 'Habitación',
      'WiFi': 'WiFi',
      'Services': 'Servicios',
      'Requests': 'Solicitudes',
      'Account': 'Cuenta',
      'Concierge': 'Conserje',
      'Add to Cart': 'Añadir al carrito',
      'Checkout': 'Pagar',
      'Submit': 'Enviar',
      'Reservation': 'Reserva'
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: { escapeValue: false }
  })

export default i18n