import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";

export async function PATCH(req: Request, { params }: { params: { taskId: string } }) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  try {
    const task = await prisma.task.update({
      where: { id: params.taskId, userId: session.user.id },
      data: { completada: true }
    });
    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json({ error: "Error al completar tarea" }, { status: 500 });
  }
}