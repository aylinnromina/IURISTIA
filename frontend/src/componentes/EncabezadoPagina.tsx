export function EncabezadoPagina({ etiqueta, titulo, descripcion, compacto = false }: { etiqueta: string; titulo: string; descripcion: string; compacto?: boolean }) {
  return <section className={compacto ? 'encabezado-pagina compacto' : 'encabezado-pagina'}><div className="contenedor">
    <span className="etiqueta">{etiqueta}</span><h1>{titulo}</h1><p>{descripcion}</p>
  </div></section>
}
