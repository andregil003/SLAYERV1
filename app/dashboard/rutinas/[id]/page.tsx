import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faPlus } from "@fortawesome/free-solid-svg-icons";
import { TaskItem } from "@/components/TaskItem";

export default async function RutinaDetailPage({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;

  const rutina = await prisma.routine.findUnique({
    where: { id: params.id, userId: session.user.id },
    include: { tasks: true, block: true }
  });

  if (!rutina) return <div className="p-6 text-white">Rutina no encontrada</div>;

  const tareasCompletadas = rutina.tasks.filter(t => t.completada).length;
  const progreso = rutina.tasks.length === 0 ? 0 : Math.round((tareasCompletadas / rutina.tasks.length) * 100);

  return (
    <div className="flex flex-col relative min-h-[80vh] p-5 pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Link href="/dashboard/rutinas" className="w-8 h-8 flex items-center justify-center bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-lg hover:border-[#E8FF3F] transition-colors">
          <FontAwesomeIcon icon={faArrowLeft} className="text-[#888] text-[13px]" />
        </Link>
        <div className="flex-1">
          <div className="text-[16px] text-[#f0f0f0] font-medium">{rutina.nombre}</div>
          <div className="text-[11px] text-[#666] uppercase">{rutina.block.tipo} · {rutina.frecuencia}</div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 flex items-center gap-4 mb-6">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="32" cy="32" r="28" stroke="#1e1e1e" strokeWidth="6" fill="none" />
            <circle cx="32" cy="32" r="28" stroke="#E8FF3F" strokeWidth="6" fill="none" strokeDasharray="175.9" strokeDashoffset={175.9 - (175.9 * progreso) / 100} className="transition-all duration-500" />
          </svg>
          <span className="absolute text-[13px] text-[#f0f0f0] font-medium">{progreso}%</span>
        </div>
        <div className="flex-1">
          <div className="text-[13px] text-[#f0f0f0] font-medium">{tareasCompletadas} de {rutina.tasks.length} completadas</div>
          <div className="text-[11px] text-[#666] mt-1">{rutina.descripcion || "Sin descripción"}</div>
        </div>
      </div>

      {/* Tareas */}
      <div className="flex justify-between items-center mb-3">
        <span className="text-[11px] text-[#666] uppercase tracking-[0.08em]">Tareas</span>
        <Link href={`/dashboard/rutinas/nueva-tarea?routineId=${rutina.id}`} className="text-[11px] text-[#E8FF3F] cursor-pointer hover:underline">
          + añadir
        </Link>
      </div>

      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-2 px-4 mb-6">
        {rutina.tasks.length === 0 ? (
          <div className="py-4 text-center text-[#555] text-[12px]">No hay tareas en esta rutina.</div>
        ) : (
          rutina.tasks.map((task) => (
            <TaskItem key={task.id} task={task} />
          ))
        )}
      </div>
    </div>
  );
}