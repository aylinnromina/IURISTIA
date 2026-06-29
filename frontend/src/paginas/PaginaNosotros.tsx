import { Link } from 'react-router-dom'

export function PaginaNosotros() {
  return <>
    <section className="portada-nosotros"><div className="contenedor">
      <div><span className="etiqueta clara">QUIÉNES SOMOS</span><h1>Conocimiento jurídico pensado para la vida real.</h1></div>
      <p>IURISTIA es una plataforma de formación y orientación que busca hacer comprensibles los temas jurídicos sin restarles precisión, responsabilidad ni contexto.</p>
    </div></section>

    <section className="seccion historia"><div className="contenedor historia-cuadricula">
      <div className="historia-imagen"></div>
      <div><span className="etiqueta">NUESTRA RAZÓN DE SER</span><h2>La información correcta ayuda a prevenir decisiones costosas.</h2><p>Muchas obligaciones legales se descubren cuando el problema ya comenzó. IURISTIA propone una relación diferente con el Derecho: comprender primero para poder actuar con mayor seguridad.</p><p>La plataforma atiende a pequeñas y medianas empresas, negocios en formación, estudiantes y personas con dudas jurídicas. Organizamos el conocimiento, explicamos su contexto y lo relacionamos con situaciones concretas.</p><p>Cuando una situación requiere atención especializada, ayudamos a reconocer el riesgo y a identificar cuál puede ser el siguiente paso.</p></div>
    </div></section>

    <section className="seccion identidad"><div className="contenedor">
      <div className="identidad-titulo"><span className="etiqueta">IDENTIDAD INSTITUCIONAL</span><h2>Una dirección clara para cada contenido.</h2></div>
      <div className="identidad-textos">
        <article><h3>Misión</h3><p>Facilitar el acceso a conocimiento jurídico confiable mediante programas, orientación y recursos que permitan comprender obligaciones, prevenir conflictos y tomar decisiones informadas.</p></article>
        <article><h3>Visión</h3><p>Ser una plataforma referente en México y Latinoamérica por la claridad de sus contenidos, su ética profesional y la utilidad práctica de sus soluciones formativas.</p></article>
      </div>
    </div></section>

    <section className="seccion principios"><div className="contenedor">
      <div><span className="etiqueta">NUESTROS PRINCIPIOS</span><h2>Lo que debe percibirse en cada experiencia con IURISTIA.</h2></div>
      <dl><div><dt>Claridad</dt><dd>Explicar con orden, lenguaje accesible y precisión.</dd></div><div><dt>Legalidad</dt><dd>Actuar dentro del marco jurídico y promover su cumplimiento.</dd></div><div><dt>Prevención</dt><dd>Anticipar riesgos antes de que se conviertan en conflictos.</dd></div><div><dt>Responsabilidad</dt><dd>Actualizar contenidos y reconocer los límites de cada servicio.</dd></div></dl>
    </div></section>

    <section className="seccion nota-calidad"><div className="contenedor"><div><span className="etiqueta clara">COMPROMISO DE CALIDAD</span><h2>Actualización y mejora continua.</h2></div><p>Revisamos nuestros contenidos, herramientas y procesos para mantener una oferta pertinente, profesional y alineada con las necesidades de quienes utilizan la plataforma.</p><Link className="boton boton-claro" to="/contacto">Contactar</Link></div></section>
  </>
}
