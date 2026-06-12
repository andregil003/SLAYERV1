import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { createTask } from "@/modules/tasks/tasks.service";
import { revalidatePath } from "next/cache";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  try {
    const body = await req.json();
    const task = await createTask({
      userId: session.user.id,
      ...body,
      fecha: new Date(body.fecha),
    });

    // 💥 Esto limpia la caché de la página de la rutina para que aparezca al instante
    if (body.routineId) {
      revalidatePath(`/dashboard/rutinas/${body.routineId}`);
    }

    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json({ error: "Error al crear tarea" }, { status: 500 });
  }
}