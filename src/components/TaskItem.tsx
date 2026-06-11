"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export function TaskItem({ task }: { task: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    if (task.completada || loading) return; // Si ya está completada, no hace nada
    
    setLoading(true);
    const res = await fetch(`/api/tasks/${task.id}`, { method: 'PATCH' });
    
    if (res.ok) {
      router.refresh(); // Esto recargará la página para que el anillo de progreso avance
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3 py-3 border-b-[0.5px] border-[#1e1e1e] last:border-0">
      <div 
        onClick={handleComplete}
        className={`w-5 h-5 rounded-full border-[1.5px] flex items-center justify-center cursor-pointer transition-all ${task.completada ? 'bg-[#E8FF3F] border-[#E8FF3F]' : 'border-[#444] hover:border-[#E8FF3F]'}`}
      >
        {task.completada && <FontAwesomeIcon icon={faCheck} className="text-[10px] text-[#0a0a0a]" />}
      </div>
      
      <div className="flex-1">
        <div className={`text-[13px] transition-all ${task.completada ? 'text-[#555] line-through' : 'text-[#f0f0f0]'}`}>
          {task.nombre}
        </div>
        <div className="text-[10px] text-[#555] mt-0.5">
          {task.dificultad} · {task.duracion} min
        </div>
      </div>
      
      <div className={`text-[10px] rounded-md px-2 py-1 transition-colors ${task.completada ? 'bg-[#1a1a1a] text-[#555]' : 'bg-[#1e2200] text-[#E8FF3F]'}`}>
        +{task.xpEstimado} XP
      </div>
    </div>
  );
}