import { useLocation } from 'react-router-dom'
import { configuracionSitio } from '../datos/configuracionSitio'

export function BotonWhatsApp() {
  const { pathname } = useLocation()
  if (pathname === '/acceso') return null
  const enlace = `https://wa.me/${configuracionSitio.numeroWhatsApp}?text=${encodeURIComponent(configuracionSitio.mensajeWhatsApp)}`

  return <a className="boton-whatsapp" href={enlace} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3A12.88 12.88 0 0 0 5.13 22.72L3 29l6.48-2.08A12.97 12.97 0 1 0 16.04 3Zm0 23.55c-2.08 0-4.1-.6-5.84-1.73l-.42-.26-3.84 1.23 1.26-3.74-.28-.43a10.55 10.55 0 1 1 9.12 4.93Zm5.8-7.88c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57a9.55 9.55 0 0 1-1.77-2.2c-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.31.32-.52.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.25-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"/></svg>
  </a>
}
