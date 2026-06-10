import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    // Buscamos los bloques del usuario, ordenados por tipo (mañana, tarde, noche)
    const blocks = await prisma.block.findMany({
      where: { userId: session.user.id },
      orderBy: { horario: 'asc' },
    });

    return NextResponse.json(blocks);
  } catch (error) {
    console.error("Error fetching blocks:", error);
    return NextResponse.json({ error: "Error al obtener bloques" }, { status: 500 });
  }
}