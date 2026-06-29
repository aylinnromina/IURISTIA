import type { Curso } from '../tipos'

export const cursosDemostracion: Curso[] = [
  {
    slug: 'bases-legales-para-emprender',
    category: 'Derecho corporativo',
    title: 'Bases legales para emprender',
    description: 'Estructura jurídica, protección patrimonial y decisiones esenciales para comenzar un negocio con orden.',
    duration: '6 horas',
    level: 'Inicial',
    price: '$1,290 MXN',
    audience: 'Emprendedores y PyMEs',
    hotmartUrl: 'https://hotmart.com/es/marketplace',
  },
  {
    slug: 'contratos-sin-letra-pequena',
    category: 'Contratos',
    title: 'Contratos sin letra pequeña',
    description: 'Lectura, negociación y documentación de acuerdos para prevenir riesgos y conflictos.',
    duration: '4 horas',
    level: 'Intermedio',
    price: '$990 MXN',
    audience: 'Profesionistas y empresas',
    hotmartUrl: 'https://hotmart.com/es/marketplace',
  },
  {
    slug: 'proteccion-de-datos-para-pymes',
    category: 'Cumplimiento',
    title: 'Protección de datos para PyMEs',
    description: 'Avisos de privacidad, derechos ARCO y medidas prácticas para tratar información responsablemente.',
    duration: '3 horas',
    level: 'Inicial',
    price: '$890 MXN',
    audience: 'Empresas y responsables de área',
    hotmartUrl: 'https://hotmart.com/es/marketplace',
  },
]
