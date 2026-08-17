export interface EstadoControl {
  entidadActiva: "auto" | "personaje";
}

export function crearEstadoControl(): EstadoControl {
  return { entidadActiva: "auto" };
}