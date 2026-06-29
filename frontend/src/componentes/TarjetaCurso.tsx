import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Curso } from '../tipos'

export function TarjetaCurso({ curso }: { curso: Curso }) {
  return <article className="tarjeta-curso">
    <div className="curso-categoria"><span>{curso.category}</span><small>{curso.level}</small></div>
    <div className="curso-contenido"><p>{curso.audience}</p><h2>{curso.title}</h2><div>{curso.description}</div></div>
    <div className="curso-datos"><span><Clock3 />{curso.duration}</span><strong>{curso.price}</strong></div>
    <div className="curso-enlaces"><Link to={`/cursos/${curso.slug}`}>Ver contenido</Link><a href={curso.hotmartUrl} target="_blank" rel="noreferrer">Hotmart <ArrowUpRight /></a></div>
  </article>
}
