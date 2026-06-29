import { Link } from 'react-router-dom'
import { configuracionSitio } from '../datos/configuracionSitio'
import { LogoIuristia } from './LogoIuristia'

export function PiePagina() {
  return <footer className="pie-pagina">
    <div className="contenedor pie-principal">
      <div className="pie-marca"><LogoIuristia /><p>Conocimiento jurídico<br />para decidir con claridad.</p></div>
      <div className="pie-navegacion"><small>EXPLORA</small><nav><Link to="/">Inicio</Link><Link to="/nosotros">Nosotros</Link><Link to="/servicios">Programas</Link><Link to="/cursos">Cursos</Link></nav></div>
      <div className="pie-contacto"><small>CONTACTO</small><a href={`mailto:${configuracionSitio.correo}`}>{configuracionSitio.correo}</a><Link to="/contacto">Enviar una consulta →</Link></div>
    </div>
    <div className="pie-base"><div className="contenedor pie-legal"><span>© 2026 IURISTIA · Crece · Trasciende</span><span><Link to="/privacidad">Aviso de privacidad</Link><Link to="/terminos">Términos de uso</Link></span></div></div>
  </footer>
}
