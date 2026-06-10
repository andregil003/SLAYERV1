import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";
import { BlockType } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "No autorizado" }, { status: 401 });
    }

    const body = await req.json();
    const { mainBlock } = body; // Recibe "MORNING", "AFTERNOON" o "NIGHT"

    // Crear los 3 bloques obligatorios para el usuario
    const blocksData = [
      { tipo: BlockType.MORNING, horario: "05:30-09:00", peso: mainBlock === "MORNING" ? 1.5 : 1.0 },
      { tipo: BlockType.AFTERNOON, horario: "13:00-18:00", peso: mainBlock === "AFTERNOON" ? 1.5 : 1.0 },
      { tipo: BlockType.NIGHT, horario: "20:00-23:00", peso: mainBlock === "NIGHT" ? 1.5 : 1.0 },
    ];

    // Ejecutamos todo en una transacción para que si falla uno, no se guarde ninguno a medias
    await prisma.$transaction(
      blocksData.map((block) =>
        prisma.block.upsert({
          where: {
            userId_tipo: { userId: session.user.id, tipo: block.tipo },
          },
          update: { peso: block.peso, horario: block.horario },
          create: { userId: session.user.id, tipo: block.tipo, peso: block.peso, horario: block.horario },
        })
      )
    );

    return NextResponse.json({ success: true, message: "Onboarding completado" });
  } catch (error) {
    console.error("Error en onboarding setup:", error);
    return NextResponse.json({ error: "Fallo interno del servidor" }, { status: 500 });
  }
}