import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

export function PaginaAcceso() {
  const [registro, setRegistro] = useState(false)
  return <section className="pagina-acceso"><div className="acceso-presentacion"><span className="etiqueta clara">ÁREA DE ALUMNOS</span><h1>Tu formación, en un solo lugar.</h1><p>Accede a programas, materiales y recursos de aprendizaje de IURISTIA.</p></div>
    <div className="acceso-formulario"><div>
      <nav><button className={!registro ? 'activo' : ''} onClick={() => setRegistro(false)}>Iniciar sesión</button><button className={registro ? 'activo' : ''} onClick={() => setRegistro(true)}>Crear cuenta</button></nav>
      <h2>{registro ? 'Crear una cuenta' : 'Bienvenido de nuevo'}</h2>
      <form onSubmit={evento => evento.preventDefault()}>
        {registro && <label>Nombre completo<input required /></label>}
        <label>Correo electrónico<input type="email" required /></label>
        <label>Contraseña<input type="password" minLength={8} required /></label>
        <button className="boton boton-oscuro">{registro ? 'Registrarme' : 'Ingresar'} <ArrowRight /></button>
      </form>
      <small>Interfaz preparada para conectar autenticación segura en una siguiente fase.</small>
    </div></div>
  </section>
}
