import { Tiposuscripcion } from "../generated/prisma/enums.js";
export function fechaDeCobro(
  fechaInicio: Date,
  tipo: Tiposuscripcion,
  anio: number,
  mes: number,
): Date | null {
  const mesInicio = fechaInicio.getUTCMonth() + 1;
  const anioInicio = fechaInicio.getUTCFullYear();

  if (anio < anioInicio || (anio === anioInicio && mes < mesInicio)) {
    return null;
  }
  if (tipo === "anual" && mes !== mesInicio) {
    return null;
  }

  const diaInicio = fechaInicio.getUTCDate();
  const diaMes = new Date(Date.UTC(anio, mes, 0)).getUTCDate();
  const dia = Math.min(diaInicio, diaMes);
  return new Date(Date.UTC(anio, mes - 1, dia));
}
