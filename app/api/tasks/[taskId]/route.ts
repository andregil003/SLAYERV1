import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { completeTask } from "@/modules/tasks/tasks.service";

export async function PATCH(req: Request, { params }: { params: { taskId: string } }) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  try {
    // 💥 Aquí estaba el error: ahora usamos el servicio que dispara la Gamificación
    const result = await completeTask(params.taskId, session.user.id);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Error al completar tarea" }, { status: 500 });
  }
}