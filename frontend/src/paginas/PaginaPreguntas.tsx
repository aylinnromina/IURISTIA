import { EncabezadoPagina } from '../componentes/EncabezadoPagina'

export const preguntas = [
  ['¿Dónde se realizan las compras?', 'Cada curso dirige a Hotmart, donde se completa el pago y se gestiona el acceso.'],
  ['¿Los cursos son para empresas o estudiantes?', 'La oferta contempla empresas, emprendedores, profesionistas, estudiantes y público general.'],
  ['¿Puedo solicitar capacitación para mi empresa?', 'Sí. Puedes utilizar el formulario de contacto para solicitar información sobre programas adaptados a equipos.'],
  ['¿Cómo recibiré acceso al curso?', 'Hotmart enviará las instrucciones al correo registrado después de confirmar la compra.'],
  ['¿Los materiales pueden compartirse?', 'No. La compra concede una licencia personal y no permite reproducir o comercializar los materiales.'],
]

export function PaginaPreguntas() {
  return <><EncabezadoPagina etiqueta="PREGUNTAS FRECUENTES" titulo="Información importante antes de comenzar." descripcion="Respuestas sobre cursos, compras, acceso y capacitación para empresas." />
    <section className="seccion preguntas"><div className="contenedor">{preguntas.map(([pregunta, respuesta]) => <details key={pregunta}><summary>{pregunta}<span>+</span></summary><p>{respuesta}</p></details>)}</div></section>
  </>
}
