import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  try {
    // 1. Buscamos todas las tareas de la base de datos
    const tareas = await prisma.task.findMany({
      where: { userId: session.user.id },
      orderBy: { fecha: 'desc' }, // Las más nuevas primero
      include: { routine: true } // Incluimos el nombre de la rutina si existe
    });

    // 2. Armamos la cabecera del Excel (CSV)
    let csvContent = "ID,Nombre Tarea,Rutina,Duracion (min),Dificultad,Prioridad,XP Ganada,Completada,Fecha\n";

    // 3. Llenamos las filas
    tareas.forEach(t => {
      const rutinaNombre = t.routine ? t.routine.nombre : "Sin rutina";
      // Escapamos los textos por si el usuario usa comas en el nombre de la tarea
      const nombreEscapado = `"${t.nombre.replace(/"/g, '""')}"`; 
      const fecha = t.fecha.toISOString().split('T')[0]; // Formato YYYY-MM-DD
      
      csvContent += `${t.id},${nombreEscapado},${rutinaNombre},${t.duracion},${t.dificultad},${t.prioridad},${t.xpEstimado},${t.completada ? 'SI' : 'NO'},${fecha}\n`;
    });

    // 4. Devolvemos la respuesta forzando al navegador a descargarlo como archivo
    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="slayer_historial_${new Date().getTime()}.csv"`,
      },
    });

  } catch (error) {
    return NextResponse.json({ error: "Error al exportar datos" }, { status: 500 });
  }
}