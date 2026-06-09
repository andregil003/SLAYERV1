// Constantes internas del módulo de gamificación.
// Nadie más debería importar este archivo directamente.

export const XP_BASE_POR_MINUTO = 0.5;
export const XP_MULTIPLICADOR_BRUTAL = 2.0;
export const XP_MULTIPLICADOR_NORMAL = 1.0;
export const XP_MULTIPLICADOR_FACIL = 0.6;
export const XP_MULTIPLICADOR_PRIORIDAD_ALTA = 1.5;
export const XP_MULTIPLICADOR_PRIORIDAD_MEDIA = 1.0;
export const XP_MULTIPLICADOR_PRIORIDAD_BAJA = 0.7;
export const XP_MULTIPLICADOR_BLOQUE_PRINCIPAL = 1.5;
export const XP_MULTIPLICADOR_INTRANSFERIBLE = 1.3;
export const XP_TECHO_TASKS_SUELTAS_DIA = 50;

export const NIVEL_MAX = 10;
export const SUBNIVELES_POR_NIVEL = 10;

// Penalizaciones por caída de nivel
export const PENALIZACION_NIVEL_10_9 = 1000;
export const PENALIZACION_NIVEL_8_7 = 600;
export const PENALIZACION_NIVEL_6 = 400;
export const PENALIZACION_NIVEL_5 = 300;
export const PENALIZACION_NIVEL_4_3 = 200;
export const PENALIZACION_NIVEL_2_1 = 100;

// Horas congelado tras caída (no puede bajar más)
export const HORAS_CONGELADO_NIVEL_10 = 72;
export const HORAS_CONGELADO_NIVEL_8 = 48;
export const HORAS_CONGELADO_RESTO = 24;

// Streaks y tokens
export const DIAS_STREAK_PARA_TOKEN = 7;
export const TOKENS_MAX_ACUMULABLES = 2;
export const DIAS_RECUPERACION_SIN_TOKEN = 3;
