/**
 * Constantes globales compartidas entre módulos.
 * Si solo un módulo usa una constante, debe vivir dentro de ese módulo.
 */
export const BLOQUES = ["morning", "afternoon", "night"] as const;
export type Bloque = (typeof BLOQUES)[number];

export const MODO_BRUTAL_DEFAULT = false;

export const XP_MIN_PARA_NIVEL_1 = 0;
export const XP_MAX_SISTEMA = 999_999;

export const NIVEL_MAX_INDIVIDUAL = 10;
export const NIVEL_MAX_SQUAD = 10;

export const TIMEZONE_DEFAULT = "America/Guatemala";
