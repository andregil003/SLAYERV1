import React from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f0f0f0] font-sans flex flex-col relative pb-20">
      {/* Contenedor principal (dejamos espacio abajo para el nav) */}
      <main className="flex-1 w-full max-w-md mx-auto p-5">
        {children}
      </main>

      {/* Bottom Navigation (5 tabs) */}
      <nav className="fixed bottom-0 left-0 w-full bg-[#0a0a0a]/90 backdrop-blur-md border-t-[0.5px] border-[#2a2a2a] flex justify-around items-center pb-safe pt-2 px-2 z-50">
        {/* 1. Inicio (Activo) */}
        <button className="flex flex-col items-center p-2 text-[#E8FF3F]">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          <span className="text-[10px] mt-1 font-medium">Inicio</span>
        </button>
        
        {/* 2. Rutinas */}
        <button className="flex flex-col items-center p-2 text-[#666] hover:text-[#aaa] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
          <span className="text-[10px] mt-1">Rutinas</span>
        </button>

        {/* 3. Acción Central (Tasks Rápidas) */}
        <button className="flex items-center justify-center -mt-6 bg-[#E8FF3F] text-[#0a0a0a] rounded-full w-14 h-14 border-4 border-[#0a0a0a] shadow-[0_0_15px_rgba(232,255,63,0.3)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        </button>

        {/* 4. Squads */}
        <button className="flex flex-col items-center p-2 text-[#666] hover:text-[#aaa] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span className="text-[10px] mt-1">Squads</span>
        </button>

        {/* 5. Perfil / Stats */}
        <button className="flex flex-col items-center p-2 text-[#666] hover:text-[#aaa] transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          <span className="text-[10px] mt-1">Perfil</span>
        </button>
      </nav>
    </div>
  );
}