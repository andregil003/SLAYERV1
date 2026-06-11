"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faListCheck, faPlus, faUsers, faUser } from "@fortawesome/free-solid-svg-icons";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#111] border-t-[0.5px] border-[#222] flex justify-around items-center px-2 py-3 z-50">
      
      <Link href="/dashboard" className={`flex flex-col items-center gap-1 ${pathname === '/dashboard' ? 'text-[#E8FF3F]' : 'text-[#555] hover:text-[#888]'}`}>
        <FontAwesomeIcon icon={faHouse} className="text-[20px]" />
        <span className="text-[9px]">Inicio</span>
      </Link>

      <Link href="/dashboard/rutinas" className={`flex flex-col items-center gap-1 ${pathname === '/dashboard/rutinas' ? 'text-[#E8FF3F]' : 'text-[#555] hover:text-[#888]'}`}>
        <FontAwesomeIcon icon={faListCheck} className="text-[20px]" />
        <span className="text-[9px]">Rutinas</span>
      </Link>

      {/* Botón Central de Agregar (Abre la pestaña de Rutinas para empezar) */}
      <Link href="/dashboard/rutinas" className="flex flex-col items-center justify-center w-14 h-14 bg-[#E8FF3F] rounded-full text-[#0a0a0a] shadow-[0_0_15px_rgba(232,255,63,0.3)] -mt-8 transition-transform active:scale-95">
        <FontAwesomeIcon icon={faPlus} className="text-[24px]" />
      </Link>

      <Link href="/dashboard/squads" className={`flex flex-col items-center gap-1 ${pathname === '/dashboard/squads' ? 'text-[#E8FF3F]' : 'text-[#555] hover:text-[#888]'}`}>
        <FontAwesomeIcon icon={faUsers} className="text-[20px]" />
        <span className="text-[9px]">Squads</span>
      </Link>

      <Link href="/dashboard/perfil" className={`flex flex-col items-center gap-1 ${pathname === '/dashboard/perfil' ? 'text-[#E8FF3F]' : 'text-[#555] hover:text-[#888]'}`}>
        <FontAwesomeIcon icon={faUser} className="text-[20px]" />
        <span className="text-[9px]">Perfil</span>
      </Link>

    </div>
  );
}