"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus, faSun, faMoon, faCloudSun } from "@fortawesome/free-solid-svg-icons";

interface Routine {
  id: string;
  nombre: string;
  descripcion: string;
  frecuencia: string;
  block: { tipo: string; peso: number };
  tasks: any[];
}

export default function RutinasPage() {
  const { status } = useSession();
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Estado del modal de creación
  const [showModal, setShowModal] = useState(false);
  const [newNombre, setNewNombre] = useState("");
  const [newBlock, setNewBlock] = useState("MORNING");
  const [newFrecuencia, setNewFrecuencia] = useState("Diario");

  const fetchRoutines = () => {
    fetch("/api/routines")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setRoutines(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (status === "authenticated") fetchRoutines();
  }, [status]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/routines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: newNombre, frecuencia: newFrecuencia, blockTipo: newBlock })
    });
    if (res.ok) {
      setShowModal(false);
      setNewNombre("");
      fetchRoutines(); // Recarga la lista
    }
  };

  if (loading) return <div className="text-[#666] text-sm animate-pulse">Cargando rutinas...</div>;

  const renderRoutinesByBlock = (tipo: string, title: string, icon: any, colorClass: string) => {
    const blockRoutines = routines.filter(r => r.block.tipo === tipo);
    
    return (
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[11px] text-[#666] uppercase tracking-[0.08em]">{title}</span>
          <span onClick={() => { setNewBlock(tipo); setShowModal(true); }} className="text-[11px] text-[#E8FF3F] cursor-pointer hover:underline">+ nueva</span>
        </div>
        
        {blockRoutines.length === 0 ? (
          <div className="text-[12px] text-[#555] border border-dashed border-[#2a2a2a] rounded-xl p-4 text-center">
            No hay rutinas asignadas.
          </div>
        ) : (
          blockRoutines.map(r => (
            <Link 
              href={`/dashboard/rutinas/${r.id}`} 
              key={r.id} 
              className="block bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3 hover:border-[#E8FF3F] transition-colors"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-[14px] text-[#f0f0f0] font-medium">{r.nombre}</div>
                  <div className="text-[11px] text-[#666] mt-1">{r.tasks.length} tareas asociadas</div>
                </div>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-opacity-10 ${colorClass}`}>
                  <FontAwesomeIcon icon={icon} className={colorClass.replace('bg-', 'text-').replace('/10', '')} />
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <span className="text-[10px] text-[#888] bg-[#1a1a1a] rounded-md px-2 py-1">{r.frecuencia}</span>
                {r.block.peso > 1.0 && <span className="text-[10px] text-[#F5A623] bg-[#2a1f00] rounded-md px-2 py-1">Bloque principal</span>}
              </div>
            </Link>
          ))
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col relative min-h-[80vh] p-5">
      <div className="text-[18px] text-[#f0f0f0] font-medium mb-6">Mis Rutinas</div>

      {renderRoutinesByBlock("MORNING", "Mañana", faSun, "bg-[#F5A623] text-[#F5A623]")}
      {renderRoutinesByBlock("AFTERNOON", "Tarde", faCloudSun, "bg-[#4FC3F7] text-[#4FC3F7]")}
      {renderRoutinesByBlock("NIGHT", "Noche", faMoon, "bg-[#CE93D8] text-[#CE93D8]")}

      {/* MODAL CREAR RUTINA */}
      {showModal && (
        <div className="fixed inset-0 bg-[#000] bg-opacity-80 backdrop-blur-sm flex items-center justify-center z-[100] p-5">
          <form onSubmit={handleCreate} className="bg-[#111] border-[0.5px] border-[#2a2a2a] w-full max-w-sm rounded-2xl p-5">
            <h3 className="text-[#f0f0f0] text-[16px] font-medium mb-4">Nueva Rutina</h3>
            
            <div className="mb-4">
              <label className="text-[11px] text-[#666] uppercase tracking-[0.08em] block mb-2">Nombre</label>
              <input required value={newNombre} onChange={e => setNewNombre(e.target.value)} placeholder="Ej. Ejercicio matutino" className="w-full bg-[#1a1a1a] border-[0.5px] border-[#2a2a2a] rounded-xl p-3 text-[#f0f0f0] text-[13px] outline-none focus:border-[#E8FF3F]" />
            </div>

            <div className="mb-4">
              <label className="text-[11px] text-[#666] uppercase tracking-[0.08em] block mb-2">Frecuencia</label>
              <select value={newFrecuencia} onChange={e => setNewFrecuencia(e.target.value)} className="w-full bg-[#1a1a1a] border-[0.5px] border-[#2a2a2a] rounded-xl p-3 text-[#f0f0f0] text-[13px] outline-none focus:border-[#E8FF3F]">
                <option value="Diario">Diario</option>
                <option value="Lun - Vie">Lunes a Viernes</option>
                <option value="Fines de semana">Fines de semana</option>
              </select>
            </div>

            <div className="flex gap-3 mt-6">
              <button type="button" onClick={() => setShowModal(false)} className="flex-1 p-3 rounded-xl bg-transparent border-[0.5px] border-[#333] text-[#888] text-[13px] hover:bg-[#1a1a1a]">Cancelar</button>
              <button type="submit" className="flex-1 p-3 rounded-xl bg-[#E8FF3F] text-[#0a0a0a] font-medium text-[13px] hover:bg-[#d4ed31]">Crear</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}