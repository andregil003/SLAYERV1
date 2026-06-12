import { prisma } from "@/shared/db/prisma";

// 1. ALGORITMO DE CÁLCULO DE XP REQUERIDA
// Determina cuánta XP total se necesita para pasar de un nivel al siguiente
export const calcularXpParaSiguienteNivel = (nivelActual: number) => {
  // Ej: Nivel 1 a 2 = 1000 XP | Nivel 2 a 3 = 2000 XP | Nivel 10 a 11 = 10000 XP
  return nivelActual * 1000;
};

// 2. LÓGICA DE SUBIDA DE NIVEL
export async function applyXpToUser(userId: string, xpGanada: number) {
  // Obtenemos al usuario actual
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, xp: true, nivel: true }
  });

  if (!user) throw new Error("Usuario no encontrado");

  let nuevaXp = user.xp + xpGanada;
  let nuevoNivel = user.nivel;
  let xpRequerida = calcularXpParaSiguienteNivel(nuevoNivel);
  let subioDeNivel = false;

  // Verificamos si la XP acumulada supera lo necesario para subir de nivel
  // (Usamos un while por si gana tanta XP de golpe que sube 2 niveles seguidos)
  while (nuevaXp >= xpRequerida) {
    nuevaXp -= xpRequerida; // Restamos la XP usada para subir
    nuevoNivel += 1; // Subimos de nivel
    xpRequerida = calcularXpParaSiguienteNivel(nuevoNivel); // Calculamos el próximo techo
    subioDeNivel = true;
  }

  // Actualizamos la base de datos con los nuevos valores
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { 
      xp: nuevaXp,
      nivel: nuevoNivel
    }
  });

  return {
    user: updatedUser,
    subioDeNivel,
    xpRequerida // Lo devolvemos para que el frontend pueda dibujar la barra de progreso
  };
}