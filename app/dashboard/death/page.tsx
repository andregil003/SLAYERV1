import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";
import { getDeathScreenData } from "@/modules/gamification/gamification.constants";
import Link from "next/link";

export default async function DeathPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return null;

  // Obtenemos el nivel actual para saber qué humillación mostrarle
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { nivel: true }
  });

  if (!user) return null;

  const deathData = getDeathScreenData(user.nivel);

  // MOCK: Global Stress Meter (Fase 6: Esto vendrá de Redis)
  const totalUsuarios = 6200;
  const usuariosCaidosHoy = 3847; 
  const stressPorcentaje = Math.round((usuariosCaidosHoy / totalUsuarios) * 100);

  return (
    <div className="min-h-screen bg-[#000] flex flex-col items-center justify-center p-6 text-center">
      <div className="text-[11px] tracking-[0.2em] text-[#444] uppercase mb-10">SISTEMA NEXUS</div>

      {/* Título de caída */}
      <div className="text-4xl font-bold text-[#CC0000] tracking-widest mb-2" style={{ textShadow: "0 0 40px rgba(204,0,0,0.4)" }}>
        {deathData.titulo}
      </div>
      <div className="text-[11px] text-[#444] tracking-[0.15em] uppercase mb-8">
        {deathData.subtitulo}
      </div>

      <div className="text-xs text-[#555] mb-6 max-w-xs leading-relaxed">
        {deathData.contexto}
      </div>

      {/* Frase brutal */}
      <div className="border-l-2 border-[#CC0000] pl-4 text-left mb-10 max-w-xs">
        <div className="text-[13px] text-[#CC0000] leading-relaxed italic">
          {deathData.frase}
        </div>
      </div>

      {/* Penalización */}
      <div className="bg-[#1a0000] border-[0.5px] border-[#440000] rounded-xl p-4 mb-8 w-full max-w-sm">
        <div className="text-[10px] text-[#CC0000] uppercase tracking-widest mb-1">Penalización activa</div>
        <div className="text-xs text-[#ff4444] font-bold">{deathData.penalizacionTitulo}</div>
        <div className="text-[11px] text-[#666] mt-1">{deathData.penalizacionDesc}</div>
      </div>

      {/* GLOBAL STRESS METER */}
      <div className="bg-[#111] border-[0.5px] border-[#222] rounded-xl p-4 mb-10 w-full max-w-sm text-left">
        <div className="flex justify-between items-center mb-2">
          <div className="text-[10px] text-[#555] uppercase tracking-widest">Global Stress Meter</div>
          <div className="text-[10px] text-[#888] flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-[#CC0000] rounded-full animate-pulse"></span> EN VIVO
          </div>
        </div>
        <div className="text-2xl font-bold text-[#CC0000] mb-0.5">{usuariosCaidosHoy}</div>
        <div className="text-[11px] text-[#555]">personas fallaron sus rutinas hoy</div>
        
        <div className="h-2 w-full bg-[#222] rounded-full mt-3 overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-[#E8FF3F] to-[#FF3B30] transition-all" 
            style={{ width: `${stressPorcentaje}%` }}
          ></div>
        </div>
        <div className="text-[10px] text-[#444] mt-1 text-right">{stressPorcentaje}% de usuarios activos fallaron</div>
      </div>

      {/* Botón de salida */}
      <Link href="/dashboard" className="bg-transparent border-[0.5px] border-[#333] rounded-lg px-8 py-3 text-[#555] text-xs hover:bg-[#111] transition-colors">
        Levantarse de nuevo
      </Link>
    </div>
  );
}