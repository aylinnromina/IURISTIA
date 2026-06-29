import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { EncabezadoPagina } from '../componentes/EncabezadoPagina'
import { TarjetaCurso } from '../componentes/TarjetaCurso'
import { cursosDemostracion } from '../datos/cursos'
import { obtenerCursos } from '../servicios/servicioApi'
import type { Curso } from '../tipos'

export function PaginaCursos() {
  const [cursos, setCursos] = useState<Curso[]>(cursosDemostracion)
  const [busqueda, setBusqueda] = useState('')
  useEffect(() => { obtenerCursos().then(resultado => setCursos(resultado.cursos)) }, [])
  const visibles = cursos.filter(curso => `${curso.title} ${curso.category} ${curso.audience}`.toLowerCase().includes(busqueda.toLowerCase()))

  return <><EncabezadoPagina compacto etiqueta="CATÁLOGO" titulo="Programas jurídicos para aprender y aplicar." descripcion="Consulta contenido, duración, nivel y precio antes de acceder a Hotmart." />
    <section className="seccion catalogo"><div className="contenedor">
      <div className="buscador-cursos"><label><Search /><input value={busqueda} onChange={evento => setBusqueda(evento.target.value)} placeholder="Buscar por tema, curso o público" /></label><span>{visibles.length} cursos</span></div>
      <div className="cuadricula-cursos">{visibles.map(curso => <TarjetaCurso curso={curso} key={curso.slug} />)}</div>
    </div></section>
  </>
}
