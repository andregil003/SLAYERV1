"use client";

import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

interface Block {
  id: string;
  tipo: string;
  horario: string;
  peso: number;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [loadingBlocks, setLoadingBlocks] = useState(true);

  // Progreso ficticio (luego se calculará con las tareas completadas)
  const progressPercentage = 65; 
  const circleRadius = 40;
  const circleCircumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circleCircumference - (progressPercentage / 100) * circleCircumference;

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/blocks")
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data)) setBlocks(data);
          setLoadingBlocks(false);
        })
        .catch(() => setLoadingBlocks(false));
    }
  }, [status]);

  if (status === "unauthenticated") redirect("/login");
  if (status === "loading") return <div className="text-[#666] text-sm animate-pulse">Cargando stats...</div>;

  const getBlockName = (tipo: string) => {
    if (tipo === "MORNING") return "Mañana";
    if (tipo === "AFTERNOON") return "Tarde";
    return "Noche";
  };

  const getBlockColor = (tipo: string) => {
    if (tipo === "MORNING") return "text-[#F5A623] border-[#F5A623]";
    if (tipo === "AFTERNOON") return "text-[#4FC3F7] border-[#4FC3F7]";
    return "text-[#CE93D8] border-[#CE93D8]";
  };

  // Simulación de estados para cumplir la fase 3
  const getBlockStatus = (tipo: string) => {
    if (tipo === "MORNING") return { label: "Completado", class: "bg-[#2a2a2a] text-[#888]" };
    if (tipo === "AFTERNOON") return { label: "Activo", class: "bg-[#E8FF3F]/20 text-[#E8FF3F] animate-pulse" };
    return { label: "Pendiente", class: "bg-transparent border border-[#2a2a2a] text-[#666]" };
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Top Section: Anillo de Progreso y Stats Base */}
      <div className="flex items-center justify-between mt-4">
        <div>
          <h1 className="text-[22px] font-medium leading-tight">
            Nivel <span className="text-[#E8FF3F]">{session?.user?.nivel || 1}</span>
          </h1>
          <p className="text-[13px] text-[#888] mt-1">{session?.user?.xp || 0} XP Total | {session?.user?.racha || 0} 🔥</p>
        </div>
        
        {/* Anillo de progreso diario */}
        <div className="relative flex items-center justify-center w-24 h-24">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            {/* Círculo de fondo */}
            <circle cx="50" cy="50" r={circleRadius} stroke="#2a2a2a" strokeWidth="8" fill="transparent" />
            {/* Círculo de progreso */}
            <circle
              cx="50" cy="50" r={circleRadius} stroke="#E8FF3F" strokeWidth="8" fill="transparent"
              strokeDasharray={circleCircumference} strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out" strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-[18px] font-bold text-[#f0f0f0]">{progressPercentage}%</span>
          </div>
        </div>
      </div>

      {/* Renderizado de Bloques Dinámicos con Estado */}
      <div>
        <h2 className="text-[14px] font-medium text-[#888] tracking-wider mb-4 border-b-[0.5px] border-[#2a2a2a] pb-2">
          BLOQUES DE HOY
        </h2>
        
        {loadingBlocks ? (
          <div className="text-[#666] text-sm animate-pulse">Cargando bloques...</div>
        ) : blocks.length > 0 ? (
          <div className="grid gap-4">
            {blocks.map(block => {
              const statusInfo = getBlockStatus(block.tipo);
              return (
                <div key={block.id} className="bg-[#161616] border-[0.5px] border-[#2a2a2a] p-4 rounded-2xl flex flex-col gap-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className={`text-[12px] font-bold tracking-wider mb-1 ${getBlockColor(block.tipo).split(' ')[0]}`}>
                        {getBlockName(block.tipo)} {block.peso > 1.0 && <span className="ml-1 text-[#E8FF3F] text-[10px]">(XP x1.5)</span>}
                      </div>
                      <div className="text-[14px] text-[#f0f0f0]">{block.horario}</div>
                    </div>
                    
                    {/* Badge de Estado */}
                    <div className={`px-2 py-1 rounded text-[10px] font-medium tracking-wide ${statusInfo.class}`}>
                      {statusInfo.label}
                    </div>
                  </div>
                  
                  {/* Progress bar visual interno del bloque */}
                  <div className="w-full bg-[#0a0a0a] h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full ${getBlockColor(block.tipo).split(' ')[0].replace('text-', 'bg-')} opacity-80`} style={{ width: block.tipo === 'MORNING' ? '100%' : block.tipo === 'AFTERNOON' ? '45%' : '0%' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center justify-center py-10 border border-dashed border-[#2a2a2a] rounded-2xl">
            <p className="text-[12px] text-[#555]">No tienes bloques configurados aún.</p>
          </div>
        )}
      </div>
    </div>
  );
}