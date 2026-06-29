import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { EncabezadoPagina } from '../componentes/EncabezadoPagina'

const servicios = [
  ['Derecho corporativo y empresarial', 'Estructura jurídica, relaciones entre socios, contratos y prevención de riesgos para empresas que comienzan o están creciendo.'],
  ['Capacitación para empresas', 'Programas para fortalecer equipos en temas laborales, privacidad, cumplimiento, seguridad y responsabilidades jurídicas.'],
  ['Orientación jurídica en línea', 'Sesiones para comprender una situación, identificar información relevante y definir una ruta inicial de atención.'],
  ['Recursos digitales', 'Guías, formatos comentados, plantillas e instructivos para facilitar la gestión jurídica y empresarial.'],
]

export function PaginaServicios() {
  return <><EncabezadoPagina etiqueta="SERVICIOS" titulo="Soluciones jurídicas con enfoque preventivo." descripcion="Información, capacitación y herramientas para comprender riesgos y construir decisiones con mayor seguridad." />
    <section className="seccion lista-servicios"><div className="contenedor">{servicios.map(([titulo, texto]) => <article key={titulo}><h2>{titulo}</h2><p>{texto}</p><Link to="/contacto">Solicitar información <ArrowRight /></Link></article>)}</div></section>
  </>
}
