import type { Bloque } from "@/shared/constants/global.constants";

export type { Bloque };

export type Dificultad = "facil" | "normal" | "brutal";
export type Prioridad = "baja" | "media" | "alta";
export type AIPersonality = "mentor" | "drill" | "analyst" | "berserker";

export interface UserBase {
  id: string;
  nombre: string;
  email: string;
  nivel: number;
  xp: number;
  rachaActual: number;
  tokens: number;
  aiPersonality: AIPersonality;
}

export interface ApiResponse<T = unknown> {
  ok: boolean;
  data?: T;
  error?: string;
}
