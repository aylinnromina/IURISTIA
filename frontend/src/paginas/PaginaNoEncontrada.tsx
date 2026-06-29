import { Link } from 'react-router-dom'

export function PaginaNoEncontrada() {
  return <section className="pagina-no-encontrada"><span>404</span><h1>Esta página no existe.</h1><Link className="boton boton-oscuro" to="/">Volver al inicio</Link></section>
}
