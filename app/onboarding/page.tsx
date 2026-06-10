"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [mainBlock, setMainBlock] = useState("MORNING");
  const [loading, setLoading] = useState(false);

  const saveConfig = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/user/setup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mainBlock }),
      });
      if (res.ok) router.push("/dashboard");
    } catch (error) {
      console.error(error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0] p-5 font-sans flex flex-col">
      {/* Indicadores de progreso */}
      <div className="flex gap-[6px] justify-center mb-6 pt-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-2 rounded-full ${
              step === i ? "w-5 bg-[#E8FF3F]" : step > i ? "w-2 bg-[#555]" : "w-2 bg-[#333]"
            } transition-all duration-300`}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="flex-1">
          <h1 className="text-[20px] font-medium mb-1">Definí tus bloques</h1>
          <p className="text-[12px] text-[#666] mb-5 leading-relaxed">
            ¿A qué horas sos más productivo? Configurá los rangos de cada bloque del día.
          </p>
          {/* Aquí irían los inputs de hora, por ahora los dejamos estáticos visualmente */}
          <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3">
             <div className="text-[#F5A623] text-[11px] mb-2 font-medium">Mañana (5:30 AM - 9:00 AM)</div>
             <p className="text-[10px] text-[#555]">Tareas de alta energía.</p>
          </div>
          <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3">
             <div className="text-[#4FC3F7] text-[11px] mb-2 font-medium">Tarde (1:00 PM - 6:00 PM)</div>
          </div>
          <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 mb-3">
             <div className="text-[#CE93D8] text-[11px] mb-2 font-medium">Noche (8:00 PM - 11:00 PM)</div>
          </div>
          <button onClick={() => setStep(2)} className="w-full p-[13px] rounded-xl bg-[#E8FF3F] text-[#0a0a0a] text-[14px] font-medium mt-4">Continuar</button>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1">
          <h1 className="text-[20px] font-medium mb-1">¿Cuál es tu momento?</h1>
          <p className="text-[12px] text-[#666] mb-5 leading-relaxed">
            El bloque principal da más XP. Elegí el momento donde sos más efectivo.
          </p>
          
          {["MORNING", "AFTERNOON", "NIGHT"].map((block) => (
            <div 
              key={block}
              onClick={() => setMainBlock(block)}
              className={`bg-[#161616] border-[0.5px] rounded-2xl p-4 mb-3 cursor-pointer flex items-center transition-all ${mainBlock === block ? 'border-[#E8FF3F] opacity-100' : 'border-[#2a2a2a] opacity-60'}`}
            >
              <div className="flex-1">
                <div className="text-[14px] font-medium">{block === "MORNING" ? "Mañana" : block === "AFTERNOON" ? "Tarde" : "Noche"}</div>
                <div className="text-[11px] text-[#666]">XP x1.5</div>
              </div>
            </div>
          ))}

          <button onClick={() => setStep(3)} className="w-full p-[13px] rounded-xl bg-[#E8FF3F] text-[#0a0a0a] text-[14px] font-medium mt-4">Continuar</button>
        </div>
      )}

      {step === 3 && (
        <div className="flex-1">
          <h1 className="text-[20px] font-medium mb-1">¿Cómo empezamos?</h1>
          <p className="text-[12px] text-[#666] mb-5 leading-relaxed">
            Podés crear tu primera rutina con IA o empezar desde cero.
          </p>
          
          <button onClick={saveConfig} disabled={loading} className="w-full p-[13px] rounded-xl bg-[#E8FF3F] text-[#0a0a0a] text-[14px] font-medium mb-2 opacity-50 cursor-not-allowed">
            Generar con Gemini (Próximamente)
          </button>
          
          <button onClick={saveConfig} disabled={loading} className="w-full p-[13px] rounded-xl bg-[#161616] border-[0.5px] border-[#2a2a2a] text-[#f0f0f0] text-[14px] font-medium">
            {loading ? "Guardando..." : "Empezar desde cero"}
          </button>
        </div>
      )}
    </div>
  );
}