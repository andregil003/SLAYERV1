import type { Dificultad, Prioridad, Bloque } from "@/shared/types/global.types";

export type NivelRango = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export interface XPCalculoInput {
  duracion: number;       // minutos
  dificultad: Dificultad;
  prioridad: Prioridad;
  bloque: Bloque;
  esBloquePrivado: boolean; // si es el bloque principal del usuario
  esTransferible: boolean;
}

export interface XPCalculoOutput {
  xpEstimado: number;
  multiplicadores: {
    dificultad: number;
    prioridad: number;
    bloque: number;
    transferibilidad: number;
  };
  desglose: string; // ej: "30min × 0.5 × 2.0 (brutal) × 1.5 (principal)"
}

export interface PenalizacionCaida {
  xpPerdido: number;
  horasCongelado: number;
  tipo: "nivel_10_9" | "nivel_8_7" | "nivel_6" | "nivel_5" | "nivel_4_3" | "nivel_2_1";
}
