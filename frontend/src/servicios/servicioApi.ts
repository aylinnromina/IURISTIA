import { cursosDemostracion } from '../datos/cursos'
import type { Curso, DatosContacto } from '../tipos'

const URL_API = import.meta.env.VITE_API_URL ?? 'http://localhost:8081/api'

export async function obtenerCursos(): Promise<{ cursos: Curso[]; conectado: boolean }> {
  const controlador = new AbortController()
  const limite = window.setTimeout(() => controlador.abort(), 2500)
  try {
    const respuesta = await fetch(`${URL_API}/public/courses`, { signal: controlador.signal })
    if (!respuesta.ok) throw new Error('No fue posible consultar los cursos.')
    const cursos = await respuesta.json() as Curso[]
    return { cursos: cursos.length ? cursos : cursosDemostracion, conectado: true }
  } catch {
    return { cursos: cursosDemostracion, conectado: false }
  } finally {
    window.clearTimeout(limite)
  }
}

export async function enviarContacto(datos: DatosContacto): Promise<void> {
  const respuesta = await fetch(`${URL_API}/public/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
  if (!respuesta.ok) throw new Error('No fue posible enviar el formulario.')
}
