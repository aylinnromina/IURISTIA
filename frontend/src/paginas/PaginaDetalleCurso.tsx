import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { cursosDemostracion } from '../datos/cursos'
import { obtenerCursos } from '../servicios/servicioApi'
import type { Curso } from '../tipos'

export function PaginaDetalleCurso() {
  const { slug } = useParams()
  const [curso, setCurso] = useState<Curso | undefined>(() => cursosDemostracion.find(elemento => elemento.slug === slug))
  useEffect(() => { obtenerCursos().then(resultado => setCurso(resultado.cursos.find(elemento => elemento.slug === slug))) }, [slug])
  if (!curso) return <section className="estado-carga">Curso no encontrado.</section>

  return <>
    <section className="detalle-portada"><div className="contenedor detalle-portada-cuadricula">
      <div><Link className="volver" to="/cursos"><ArrowLeft />Volver al catálogo</Link><span className="etiqueta clara">{curso.category}</span><h1>{curso.title}</h1><p>{curso.description}</p>
        <div className="datos-principales"><span><small>Duración</small>{curso.duration}</span><span><small>Nivel</small>{curso.level}</span><span><small>Dirigido a</small>{curso.audience}</span></div>
      </div>
      <aside><small>INVERSIÓN</small><strong>{curso.price}</strong><p>El pago y el acceso al programa se gestionan mediante Hotmart.</p><a className="boton boton-acento" href={curso.hotmartUrl} target="_blank" rel="noreferrer">Comprar en Hotmart <ArrowUpRight /></a><em>Enlace demostrativo pendiente de sustituir.</em></aside>
    </div></section>
    <section className="seccion contenido-curso"><div className="contenedor">
      <article><span className="etiqueta">DESCRIPCIÓN</span><h2>¿Qué aprenderás?</h2><p>{curso.description} El programa combina fundamentos, análisis y herramientas que pueden trasladarse al contexto profesional o empresarial.</p><h3>Instructor</h3><p>Equipo académico IURISTIA. El perfil definitivo se agregará con la información proporcionada por el cliente.</p></article>
      <article><span className="etiqueta">TEMARIO PRELIMINAR</span><ol><li>Fundamentos y contexto jurídico</li><li>Riesgos y obligaciones principales</li><li>Análisis de situaciones prácticas</li><li>Herramientas y ruta de implementación</li></ol></article>
    </div></section>
  </>
}
