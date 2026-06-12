// Estos son los valores por defecto sacados de la Guía Maestra.
// En la Fase 7 (Personalización) la app leerá esto desde la base de datos (JSON del usuario).

export const DEFAULT_DEATH_SCREENS = {
  RANGO_10_9: {
    titulo: "SACRIFICADO",
    subtitulo: "— ECLIPSE —",
    contexto: "Tu disciplina flaqueó ante el destino. Has sido despojado de tu divinidad.",
    frase: "«¿De verdad pensaste que eras uno de nosotros? Solo eres un humano que se cansó de jugar a ser un Dios. Vuelve al barro.»",
    penalizacionTitulo: "FRACTURA DE ARMADURA",
    penalizacionDesc: "XP congelada por 72 horas"
  },
  RANGO_8_7: {
    titulo: "DEBILITADO",
    subtitulo: "— GRAVEDAD AUMENTADA —",
    contexto: "Te diste un día libre y tu nivel de pelea colapsó por completo.",
    frase: "«¡Qué patético! Mucho orgullo, mucha Habitación del Tiempo, pero volviste a ser un insecto. Piensa, Mark, ¡piensa!»",
    penalizacionTitulo: "GRAVEDAD AUMENTADA",
    penalizacionDesc: "XP al 50% por las próximas 48 horas"
  },
  RANGO_6: {
    titulo: "CAÍSTE",
    subtitulo: "— MALDICIÓN DE PASTO —",
    contexto: "El ritmo de tu disciplina se rompió. La horda rompió tus barricadas.",
    frase: "«Eres fuerte, pequeño héroe... pero la flojera es inevitable. Eres solo un obrero más en mi ejército de la procrastinación.»",
    penalizacionTitulo: "MALDICIÓN DE PASTO",
    penalizacionDesc: "Proyectos grandes bloqueados por 48 horas"
  },
  RANGO_5: {
    titulo: "TURNO FALLIDO",
    subtitulo: "— CORTE DE ENERGÍA —",
    contexto: "Te quedaste sin batería antes de las 6 AM. Los monstruos te atraparon.",
    frase: "«Se te acabó la energía antes de tiempo. Disfruta tu nuevo traje, animatrónico defectuoso.»",
    penalizacionTitulo: "CORTE DE ENERGÍA",
    penalizacionDesc: "Contador de racha semanal reseteado a cero"
  },
  RANGO_4_3: {
    titulo: "MUTADO",
    subtitulo: "— ENVENENAMIENTO —",
    contexto: "Tu inventario mental colapsó de chatarra y procrastinación.",
    frase: "«Tu Pip-Boy reporta niveles letales de mediocridad. Por favor, no intentes pensar el día de hoy.»",
    penalizacionTitulo: "ENVENENAMIENTO",
    penalizacionDesc: "Pierdes 10 XP por cada hora de inactividad"
  },
  RANGO_2_1: {
    titulo: "NADA",
    subtitulo: "— SISTEMA CORRUPTO —",
    contexto: "Tocaste el fondo de la piscina. Tu barra de energía ya no existe.",
    frase: "«No hay un gran final. A veces eres un huevón un martes cualquiera, y luego seguís viviendo. Qué flojera das.»",
    penalizacionTitulo: "SISTEMA CORRUPTO",
    penalizacionDesc: "Interfaz gris. Completar 3 tareas básicas para revivir"
  }
};

// Función para determinar qué pantalla mostrar según el nivel principal (1 al 100)
export const getDeathScreenData = (nivel: number) => {
  const rango = Math.ceil(nivel / 10); // Ej: Nivel 23 -> Rango 3
  if (rango >= 9) return DEFAULT_DEATH_SCREENS.RANGO_10_9;
  if (rango >= 7) return DEFAULT_DEATH_SCREENS.RANGO_8_7;
  if (rango === 6) return DEFAULT_DEATH_SCREENS.RANGO_6;
  if (rango === 5) return DEFAULT_DEATH_SCREENS.RANGO_5;
  if (rango >= 3) return DEFAULT_DEATH_SCREENS.RANGO_4_3;
  return DEFAULT_DEATH_SCREENS.RANGO_2_1;
};