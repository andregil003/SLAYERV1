import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { getRoutinesByUser, createRoutine } from "@/modules/routines";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  try {
    const routines = await getRoutinesByUser(session.user.id);
    return NextResponse.json(routines);
  } catch (error) {
    return NextResponse.json({ error: "Fallo al obtener rutinas" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  try {
    const body = await req.json();
    const newRoutine = await createRoutine({
      userId: session.user.id,
      nombre: body.nombre,
      descripcion: body.descripcion,
      frecuencia: body.frecuencia,
      blockTipo: body.blockTipo,
    });
    return NextResponse.json(newRoutine);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}