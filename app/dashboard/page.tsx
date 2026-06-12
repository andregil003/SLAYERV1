import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";
import { calcularXpParaSiguienteNivel } from "@/modules/gamification/gamification.service";

// Obligamos a Next.js a cargar los datos frescos cada vez que entrás
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;

  // 1. Obtenemos tus datos reales de PostgreSQL
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { nivel: true, xp: true }
  });

  if (!user) return null;

  // 2. Calculamos la matemática del círculo
  const xpRequerida = calcularXpParaSiguienteNivel(user.nivel);
  const progresoPorcentaje = Math.round((user.xp / xpRequerida) * 100);

  return (
    // px-5 le da el margen perfecto a los lados
    <div className="px-5 py-8">
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#f0f0f0]">Nivel {user.nivel}</h1>
          <p className="text-[13px] text-[#888] mt-1">{user.xp} XP Total | 0 🔥</p>
        </div>
        
        {/* Anillo de progreso dinámico */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="32" cy="32" r="28" stroke="#1e1e1e" strokeWidth="6" fill="none" />
            <circle 
              cx="32" cy="32" r="28" 
              stroke="#E8FF3F" 
              strokeWidth="6" 
              fill="none" 
              strokeDasharray="175.9" 
              strokeDashoffset={175.9 - (175.9 * progresoPorcentaje) / 100} 
              className="transition-all duration-1000 ease-out" 
            />
          </svg>
          <span className="absolute text-[13px] text-[#f0f0f0] font-medium">{progresoPorcentaje}%</span>
        </div>
      </div>

      <h2 className="text-[11px] text-[#666] uppercase tracking-[0.08em] mb-4">Bloques de Hoy</h2>
      
      {/* Mock temporal de los bloques para mantener el diseño visual */}
      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3">
         <div className="flex justify-between items-center mb-2">
           <span className="text-[13px] text-[#F5A623] font-medium">Mañana <span className="text-[10px] ml-1">(XP x1.5)</span></span>
           <span className="text-[10px] bg-[#1a1a1a] text-[#888] px-2 py-1 rounded">Completado</span>
         </div>
         <div className="text-[11px] text-[#888] mb-3">05:30-09:00</div>
         <div className="h-1 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
           <div className="h-full bg-[#F5A623] w-full"></div>
         </div>
      </div>

      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3 border-l-2 border-l-[#4FC3F7]">
         <div className="flex justify-between items-center mb-2">
           <span className="text-[13px] text-[#4FC3F7] font-medium">Tarde</span>
           <span className="text-[10px] bg-[#0a1a24] text-[#4FC3F7] px-2 py-1 rounded">Activo</span>
         </div>
         <div className="text-[11px] text-[#888] mb-3">13:00-18:00</div>
         <div className="h-1 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
           <div className="h-full bg-[#4FC3F7] w-[60%]"></div>
         </div>
      </div>

      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3 opacity-60">
         <div className="flex justify-between items-center mb-2">
           <span className="text-[13px] text-[#CE93D8] font-medium">Noche</span>
           <span className="text-[10px] bg-[#1a1a1a] text-[#888] px-2 py-1 rounded">Pendiente</span>
         </div>
         <div className="text-[11px] text-[#888] mb-3">20:00-23:00</div>
         <div className="h-1 w-full bg-[#1a1a1a] rounded-full overflow-hidden">
           <div className="h-full bg-[#CE93D8] w-[0%]"></div>
         </div>
      </div>

    </div>
  );
}