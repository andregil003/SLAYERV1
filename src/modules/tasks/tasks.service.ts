import { prisma } from "@/shared/db/prisma";
import { Difficulty, Priority } from "@prisma/client";
import { applyXpToUser } from "../gamification/gamification.service";

// Cálculo de XP en tiempo real (Frontend friendly)
export const calcularXP = (duracion: number, dificultad: Difficulty, prioridad: Priority, esBloquePrincipal: boolean) => {
  const baseXP = duracion * 0.5; // 0.5 XP por minuto
  const diffMult = { FACIL: 1.0, NORMAL: 1.2, BRUTAL: 1.5 }[dificultad];
  const priorMult = { BAJA: 1.0, MEDIA: 1.2, ALTA: 1.5 }[prioridad];
  const bloqueMult = esBloquePrincipal ? 1.5 : 1.0;
  
  return Math.round(baseXP * diffMult * priorMult * bloqueMult);
};

export async function createTask(data: {
  userId: string;
  routineId?: string;
  nombre: string;
  duracion: number;
  dificultad: Difficulty;
  prioridad: Priority;
  transferible: boolean;
  xpEstimado: number;
  fecha: Date;
}) {
  return await prisma.task.create({
    data
  });
}

export async function completeTask(taskId: string, userId: string) {
  // Primero marcamos la tarea como completada
  const task = await prisma.task.update({
    where: { id: taskId, userId },
    data: { completada: true }
  });

  // 💥 DISPARAMOS LA GAMIFICACIÓN
  // Le sumamos al usuario la XP que estimamos cuando creó la tarea
  const resultadoGamificacion = await applyXpToUser(userId, task.xpEstimado);

  // Devolvemos la tarea y el resultado de los niveles
  return {
    task,
    ...resultadoGamificacion
  };
}

export async function rolloverTasks(userId: string) {
  const inicioHoy = new Date();
  inicioHoy.setHours(0, 0, 0, 0);

  // Busca tareas no completadas de días anteriores que sean transferibles y las mueve a hoy
  return await prisma.task.updateMany({
    where: {
      userId,
      completada: false,
      transferible: true,
      fecha: {
        lt: inicioHoy, // Menor que el inicio de hoy (o sea, ayer o antes)
      },
    },
    data: {
      fecha: new Date(), // Cambia su fecha al día de hoy
    },
  });
}