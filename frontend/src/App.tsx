import { Route, Routes } from 'react-router-dom'
import { DisenoGeneral } from './componentes/DisenoGeneral'
import { PaginaAcceso } from './paginas/PaginaAcceso'
import { PaginaContacto } from './paginas/PaginaContacto'
import { PaginaCursos } from './paginas/PaginaCursos'
import { PaginaDetalleCurso } from './paginas/PaginaDetalleCurso'
import { PaginaInicio } from './paginas/PaginaInicio'
import { PaginaNoEncontrada } from './paginas/PaginaNoEncontrada'
import { PaginaNosotros } from './paginas/PaginaNosotros'
import { PaginaPreguntas } from './paginas/PaginaPreguntas'
import { PaginaServicios } from './paginas/PaginaServicios'
import { PaginaPrivacidad, PaginaTerminos } from './paginas/PaginasLegales'

export default function App() {
  return <Routes>
    <Route element={<DisenoGeneral />}>
      <Route index element={<PaginaInicio />} />
      <Route path="nosotros" element={<PaginaNosotros />} />
      <Route path="servicios" element={<PaginaServicios />} />
      <Route path="cursos" element={<PaginaCursos />} />
      <Route path="cursos/:slug" element={<PaginaDetalleCurso />} />
      <Route path="preguntas" element={<PaginaPreguntas />} />
      <Route path="faq" element={<PaginaPreguntas />} />
      <Route path="contacto" element={<PaginaContacto />} />
      <Route path="acceso" element={<PaginaAcceso />} />
      <Route path="privacidad" element={<PaginaPrivacidad />} />
      <Route path="terminos" element={<PaginaTerminos />} />
      <Route path="*" element={<PaginaNoEncontrada />} />
    </Route>
  </Routes>
}
