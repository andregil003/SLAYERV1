import { prisma } from "@/shared/db/prisma";
import { BlockType } from "@prisma/client";

// Obtener todas las rutinas del usuario con sus tareas y el bloque asociado
export async function getRoutinesByUser(userId: string) {
  return prisma.routine.findMany({
    where: { userId },
    include: {
      block: true,
      tasks: true,
    },
    orderBy: {
      block: { horario: 'asc' }
    }
  });
}

// Crear una rutina buscando primero el ID del bloque correcto (Mañana, Tarde o Noche)
export async function createRoutine(data: { userId: string, nombre: string, descripcion?: string, frecuencia: string, blockTipo: BlockType }) {
  const block = await prisma.block.findUnique({
    where: {
      userId_tipo: { userId: data.userId, tipo: data.blockTipo }
    }
  });

  if (!block) throw new Error("Bloque no configurado para este usuario");

  return prisma.routine.create({
    data: {
      userId: data.userId,
      blockId: block.id,
      nombre: data.nombre,
      descripcion: data.descripcion,
      frecuencia: data.frecuencia
    }
  });
}