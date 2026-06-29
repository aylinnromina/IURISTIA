import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { LogoIuristia } from './LogoIuristia'

export function BarraNavegacion() {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const cerrar = () => setMenuAbierto(false)

  return <header className="barra-navegacion">
    <div className="contenedor navegacion-interior">
      <LogoIuristia />
      <button className="boton-menu" onClick={() => setMenuAbierto(!menuAbierto)} aria-label="Abrir menú">
        {menuAbierto ? <X /> : <Menu />}
      </button>
      <nav className={menuAbierto ? 'menu-principal abierto' : 'menu-principal'}>
        <NavLink to="/" onClick={cerrar}>Inicio</NavLink>
        <NavLink to="/cursos" onClick={cerrar}>Cursos</NavLink>
        <NavLink to="/servicios" onClick={cerrar}>Programas</NavLink>
        <NavLink to="/nosotros" onClick={cerrar}>Nosotros</NavLink>
        <NavLink to="/preguntas" onClick={cerrar}>FAQ</NavLink>
        <NavLink to="/contacto" onClick={cerrar}>Contacto</NavLink>
        <NavLink className="enlace-acceso" to="/acceso" onClick={cerrar}>Acceso</NavLink>
      </nav>
    </div>
  </header>
}
