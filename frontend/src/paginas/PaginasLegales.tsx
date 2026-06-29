import { EncabezadoPagina } from '../componentes/EncabezadoPagina'

export function PaginaPrivacidad() {
  return <><EncabezadoPagina etiqueta="INFORMACIÓN LEGAL" titulo="Aviso de privacidad." descripcion="Información preliminar sobre el tratamiento y la protección de datos personales." />
    <section className="seccion texto-legal"><article className="contenedor">
      <div className="descarga-privacidad"><div><strong>Aviso integral en PDF</strong><span>Documento disponible para consulta y descarga.</span></div><a className="boton boton-oscuro" href="/documents/aviso-privacidad-iuristia.pdf" download>Descargar PDF</a></div>
      <div className="aviso-borrador">Documento preliminar. Los datos corporativos deberán completarse y validarse jurídicamente antes de publicarlo.</div>
      <h2>Responsable</h2><p>IURISTIA será responsable del tratamiento y protección de los datos personales recabados mediante esta plataforma.</p>
      <h2>Finalidades</h2><p>Los datos se utilizarán para atender solicitudes, gestionar inscripciones, prestar servicios y cumplir obligaciones contractuales.</p>
      <h2>Derechos ARCO</h2><p>Los titulares podrán solicitar acceso, rectificación, cancelación u oposición mediante el correo institucional que se confirme.</p>
    </article></section>
  </>
}

export function PaginaTerminos() {
  return <><EncabezadoPagina etiqueta="INFORMACIÓN LEGAL" titulo="Términos de uso." descripcion="Condiciones preliminares para utilizar la plataforma, sus cursos y materiales." />
    <section className="seccion texto-legal"><article className="contenedor">
      <div className="aviso-borrador">Documento preliminar sujeto a revisión jurídica antes de su publicación.</div>
      <h2>Uso de la plataforma</h2><p>El sitio, sus cursos y materiales deberán utilizarse únicamente para fines personales y lícitos.</p>
      <h2>Propiedad intelectual</h2><p>La compra concede una licencia personal y no autoriza la reproducción, distribución o comercialización del contenido.</p>
      <h2>Compras externas</h2><p>Las compras se completan mediante Hotmart y también están sujetas a las condiciones de dicha plataforma.</p>
    </article></section>
  </>
}
