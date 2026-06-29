import { ArrowRight, Mail } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { configuracionSitio } from '../datos/configuracionSitio'
import { enviarContacto } from '../servicios/servicioApi'
import type { DatosContacto } from '../tipos'

export function PaginaContacto() {
  const [estado, setEstado] = useState<'normal' | 'enviando' | 'enviado' | 'error'>('normal')
  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault(); setEstado('enviando')
    const formulario = new FormData(evento.currentTarget)
    const datos: DatosContacto = { name: String(formulario.get('name')), email: String(formulario.get('email')), interest: String(formulario.get('interest')), message: String(formulario.get('message')) }
    try { await enviarContacto(datos); setEstado('enviado'); evento.currentTarget.reset() } catch { setEstado('error') }
  }

  return <section className="pagina-contacto"><div className="contenedor contacto-cuadricula">
    <div><span className="etiqueta clara">CONTACTO</span><h1>Cuéntanos qué necesitas comprender o resolver.</h1><p>Escríbenos si buscas un curso, capacitación para tu empresa u orientación sobre nuestros servicios.</p><a className="correo-contacto" href={`mailto:${configuracionSitio.correo}`}><Mail />{configuracionSitio.correo}</a></div>
    <form onSubmit={enviar}>
      <label>Nombre completo<input name="name" required /></label>
      <label>Correo electrónico<input name="email" type="email" required /></label>
      <label>Interés<select name="interest"><option>Curso o capacitación</option><option>Servicio empresarial</option><option>Orientación jurídica</option><option>Material digital</option></select></label>
      <label>Mensaje<textarea name="message" rows={5} required /></label>
      <button className="boton boton-oscuro" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'} <ArrowRight /></button>
      {estado === 'enviado' && <p className="mensaje-formulario correcto">Solicitud recibida correctamente.</p>}
      {estado === 'error' && <p className="mensaje-formulario error">No se pudo conectar con el backend. También puedes escribirnos por correo.</p>}
    </form>
  </div></section>
}
