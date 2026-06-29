import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { BarraNavegacion } from './BarraNavegacion'
import { BotonWhatsApp } from './BotonWhatsApp'
import { PiePagina } from './PiePagina'

export function DisenoGeneral() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return <><BarraNavegacion /><main><Outlet /></main><BotonWhatsApp /><PiePagina /></>
}
