import { ArrowRight, Check, GraduationCap, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TarjetaCurso } from '../componentes/TarjetaCurso'
import { cursosDemostracion } from '../datos/cursos'

export function PaginaInicio() {
  return <>
    <section className="hero-editorial">
      <div className="hero-editorial-izquierda">
        <span className="etiqueta-editorial">FORMACIÓN JURÍDICA PROFESIONAL</span>
        <h1>Entiende el Derecho.<br />Protege lo que <em>construyes.</em></h1>
        <p>Conocimiento jurídico claro para empresas, emprendedores, estudiantes y personas que necesitan tomar decisiones con mayor seguridad.</p>
        <div className="hero-editorial-acciones">
          <Link className="boton-editorial solido" to="/cursos">Ver todos los cursos</Link>
          <Link className="enlace-editorial" to="/nosotros">Conocer IURISTIA <ArrowRight /></Link>
        </div>
      </div>
      <div className="hero-editorial-derecha">
        <div>
          <span className="etiqueta-editorial oscura">QUIÉNES SOMOS</span>
          <p className="declaracion-editorial">Una plataforma que convierte información jurídica compleja en conocimiento comprensible y aplicable.</p>
          <p>Ayudamos a reconocer riesgos, comprender obligaciones y construir una base legal más sólida antes de que surjan los problemas.</p>
        </div>
        <div className="resumen-institucional">
          <article><small>MISIÓN</small><p>Facilitar el acceso a conocimiento jurídico confiable, claro y útil.</p></article>
          <article><small>VISIÓN</small><p>Ser una plataforma referente por su rigor, ética y aplicación práctica.</p></article>
        </div>
      </div>
    </section>

    <section className="franja-editorial"><div className="contenedor"><span>Empresas y PyMEs</span><span>Emprendimientos</span><span>Estudiantes</span><span>Público general</span></div></section>

    <section className="seccion cursos-destacados"><div className="contenedor">
      <div className="cabecera-editorial"><div><span className="etiqueta-editorial">CURSOS DESTACADOS</span><h2>Programas para comenzar.</h2></div><Link className="enlace-editorial" to="/cursos">Ver catálogo completo <ArrowRight /></Link></div>
      <div className="grid-editorial-cursos">{cursosDemostracion.map(curso => <TarjetaCurso curso={curso} key={curso.slug} />)}</div>
    </div></section>

    <section className="programa-destacado">
      <div className="programa-informacion">
        <span className="etiqueta-editorial">PROGRAMA DESTACADO</span>
        <h2>Bases legales para emprender.</h2>
        <p>Un programa introductorio para comprender las decisiones jurídicas esenciales al comenzar o formalizar un negocio.</p>
        <ul><li><Check />Estructura jurídica y obligaciones iniciales</li><li><Check />Protección del patrimonio personal</li><li><Check />Relaciones entre socios</li><li><Check />Prevención de riesgos frecuentes</li></ul>
        <Link className="enlace-editorial" to="/cursos/bases-legales-para-emprender">Consultar programa <ArrowRight /></Link>
      </div>
      <div className="programa-precio">
        <span>DERECHO CORPORATIVO</span><strong>$1,290</strong><small>MXN · acceso mediante Hotmart</small>
        <div><p>Duración <b>6 horas</b></p><p>Nivel <b>Inicial</b></p><p>Dirigido a <b>Emprendedores y PyMEs</b></p></div>
        <a className="boton-editorial contorno" href="https://hotmart.com/es/marketplace" target="_blank" rel="noreferrer">Inscribirme en Hotmart</a>
      </div>
    </section>

    <section className="seccion para-quien"><div className="contenedor para-quien-grid">
      <div><span className="etiqueta-editorial">A QUIÉN NOS DIRIGIMOS</span><h2>Información jurídica para necesidades reales.</h2></div>
      <div className="lista-publicos-editorial">
        <article><ShieldCheck /><div><h3>Empresas y emprendimientos</h3><p>Prevención, cumplimiento, estructura jurídica, protección de datos y capacitación para equipos.</p></div></article>
        <article><GraduationCap /><div><h3>Estudiantes y público general</h3><p>Cursos prácticos para reforzar estudios y comprender temas legales de interés personal o familiar.</p></div></article>
      </div>
    </div></section>

    <section className="cta-dividido">
      <div className="cta-emocional"><span>CRECE · TRASCIENDE</span><h2>Decidir con claridad cambia el resultado.</h2><p>Explora la formación disponible y comienza hoy.</p><Link className="boton-editorial claro" to="/cursos">Ver cursos</Link></div>
      <div className="cta-racional"><span>LO QUE ENCUENTRAS EN IURISTIA</span><ul><li>Contenido jurídico comprensible</li><li>Casos y herramientas prácticas</li><li>Acceso flexible mediante Hotmart</li><li>Enfoque preventivo y profesional</li></ul><p className="firma-metodo">Conocer · Analizar · Aplicar · Trascender</p></div>
    </section>
  </>
}
