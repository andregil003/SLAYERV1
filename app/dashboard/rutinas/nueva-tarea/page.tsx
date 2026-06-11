"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function NuevaTareaPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const routineId = searchParams.get("routineId"); // Aquí capturamos a qué rutina pertenece

  const [nombre, setNombre] = useState("");
  const [duracion, setDuracion] = useState(30);
  const [dificultad, setDificultad] = useState<"FACIL" | "NORMAL" | "BRUTAL">("NORMAL");
  const [prioridad, setPrioridad] = useState<"BAJA" | "MEDIA" | "ALTA">("MEDIA");

  // Cálculo de XP en tiempo real según las reglas de la Guía Maestra
  const calcularXP = () => {
    const baseXP = duracion * 0.5;
    const diffMult = { FACIL: 1.0, NORMAL: 1.2, BRUTAL: 1.5 }[dificultad];
    const priorMult = { BAJA: 1.0, MEDIA: 1.2, ALTA: 1.5 }[prioridad];
    return Math.round(baseXP * diffMult * priorMult);
  };

  const handleSubmit = async () => {
    if (!nombre) return; // Validación básica
    
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        routineId, // ¡Ahora sí lo enlazamos a la rutina!
        nombre, 
        duracion, 
        dificultad, 
        prioridad,
        xpEstimado: calcularXP(),
        transferible: true,
        fecha: new Date().toISOString()
      })
    });
    
    if (res.ok) {
      router.refresh(); // Obligamos a recargar los datos
      router.push(`/dashboard/rutinas/${routineId}`); // Volvemos al detalle de la rutina
    }
  };

  return (
    <div className="p-6 bg-[#0a0a0a] min-h-screen text-[#f0f0f0] pb-24">
      <h1 className="text-xl font-medium mb-6">Nueva Tarea</h1>
      
      <div className="flex flex-col gap-5">
        <div>
          <label className="text-[11px] text-[#666] uppercase tracking-[0.08em] block mb-2">Nombre de la tarea</label>
          <input 
            placeholder="Ej. Leer 10 páginas" 
            value={nombre} onChange={e => setNombre(e.target.value)}
            className="w-full bg-[#161616] p-3 rounded-xl border-[0.5px] border-[#2a2a2a] outline-none focus:border-[#E8FF3F] text-[14px]"
          />
        </div>
        
        <div className="bg-[#161616] p-4 rounded-xl border-[0.5px] border-[#2a2a2a]">
          <label className="text-[11px] text-[#666] uppercase tracking-[0.08em] block mb-4">
            Duración estimada: <span className="text-[#E8FF3F] font-bold text-[14px] ml-1">{duracion} min</span>
          </label>
          <input 
            type="range" min="5" max="120" step="5" 
            value={duracion} onChange={e => setDuracion(Number(e.target.value))} 
            className="w-full accent-[#E8FF3F]"
          />
        </div>

        <div>
          <label className="text-[11px] text-[#666] uppercase tracking-[0.08em] block mb-2">Dificultad</label>
          <div className="flex gap-2">
            {(["FACIL", "NORMAL", "BRUTAL"] as const).map(d => (
              <button 
                key={d} 
                onClick={() => setDificultad(d)} 
                className={`flex-1 p-2 rounded-xl text-[12px] font-medium transition-colors border-[0.5px] ${dificultad === d ? 'bg-[#E8FF3F] text-[#0a0a0a] border-[#E8FF3F]' : 'bg-[#161616] text-[#888] border-[#2a2a2a] hover:bg-[#1a1a1a]'}`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-[11px] text-[#666] uppercase tracking-[0.08em] block mb-2">Prioridad</label>
          <div className="flex gap-2">
            {(["BAJA", "MEDIA", "ALTA"] as const).map(p => (
              <button 
                key={p} 
                onClick={() => setPrioridad(p)} 
                className={`flex-1 p-2 rounded-xl text-[12px] font-medium transition-colors border-[0.5px] ${prioridad === p ? 'bg-[#f0f0f0] text-[#0a0a0a] border-[#f0f0f0]' : 'bg-[#161616] text-[#888] border-[#2a2a2a] hover:bg-[#1a1a1a]'}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#1a1a1a] p-4 rounded-xl flex justify-between items-center mt-2 border-[0.5px] border-[#333]">
          <span className="text-[12px] text-[#888]">XP Estimado a ganar</span>
          <span className="text-[#E8FF3F] font-bold text-2xl">+{calcularXP()} XP</span>
        </div>

        <button 
          onClick={handleSubmit} 
          disabled={!nombre}
          className="bg-[#E8FF3F] text-[#0a0a0a] py-3 mt-4 rounded-xl font-bold shadow-[0_0_15px_rgba(232,255,63,0.2)] disabled:opacity-50 disabled:shadow-none transition-all active:scale-[0.98]"
        >
          Guardar Tarea
        </button>
      </div>
    </div>
  );
}