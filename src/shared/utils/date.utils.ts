import { TIMEZONE_DEFAULT } from "@/shared/constants/global.constants";

/**
 * Retorna la fecha actual en la zona horaria del usuario (o la default).
 */
export function hoyEnZona(timezone: string = TIMEZONE_DEFAULT): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/**
 * Retorna true si dos fechas (ISO string) son el mismo día en la zona dada.
 */
export function esMismoDia(
  fechaA: Date,
  fechaB: Date,
  timezone: string = TIMEZONE_DEFAULT
): boolean {
  const fmt = (d: Date) =>
    new Intl.DateTimeFormat("en-CA", { timeZone: timezone }).format(d);
  return fmt(fechaA) === fmt(fechaB);
}

/**
 * Retorna true si `fecha` es ayer respecto a `hoy` en la zona dada.
 */
export function esAyer(
  fecha: Date,
  hoy: Date = new Date(),
  timezone: string = TIMEZONE_DEFAULT
): boolean {
  const ayer = new Date(hoy);
  ayer.setDate(ayer.getDate() - 1);
  return esMismoDia(fecha, ayer, timezone);
}
