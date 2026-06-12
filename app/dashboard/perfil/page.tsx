import { getServerSession } from "next-auth";
import { authOptions } from "@/modules/auth/authOptions";
import { prisma } from "@/shared/db/prisma";
import { calcularXpParaSiguienteNivel } from "@/modules/gamification/gamification.service";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import { redirect } from "next/navigation"; // 1. Agregamos esto

export const dynamic = "force-dynamic";

export default async function PerfilPage() {
  const session = await getServerSession(authOptions);
  
  // Si no hay sesión, lo mandamos a login automáticamente
  if (!session?.user) redirect("/api/auth/signin");

  // 1. Buscamos el usuario y sus mejores 3 rachas históricas
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      streaks: {
        orderBy: { dias: 'desc' },
        take: 3
      }
    }
  });

  if (!user) return <div className="p-6 text-white">Usuario no encontrado</div>;

  const xpRequerida = calcularXpParaSiguienteNivel(user.nivel);
  const progresoPorcentaje = Math.round((user.xp / xpRequerida) * 100);

  // Calculamos la mejor racha (compara la actual con el récord histórico)
  const topRachas = user.streaks || [];
  const mejorRacha = topRachas.length > 0 ? Math.max(topRachas[0].dias, user.racha || 0) : (user.racha || 0);

  return (
    <div className="px-5 py-8 pb-24">
      {/* Header perfil */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-2xl bg-[#1e2200] border-[0.5px] border-[#3a4400] flex items-center justify-center flex-shrink-0">
          <span className="text-xl text-[#E8FF3F] font-medium">
            {session.user.name?.charAt(0).toUpperCase() || 'S'}
          </span>
        </div>
        <div>
          <div className="text-lg text-[#f0f0f0] font-medium">{session.user.name}</div>
          <div className="inline-flex items-center gap-1.5 bg-[#1e2200] border-[0.5px] border-[#3a4400] rounded-full px-3 py-1 mt-1">
            <span className="text-[11px] text-[#E8FF3F] font-medium tracking-wide">Nivel {user.nivel}</span>
          </div>
        </div>
      </div>

      {/* XP barra global */}
      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-5 mb-4 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <span className="text-[13px] text-[#888]">XP Total</span>
          <span className="text-[13px] text-[#E8FF3F] font-medium">{user.xp} / {xpRequerida}</span>
        </div>
        <div className="h-2.5 w-full bg-[#222] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#E8FF3F] transition-all duration-1000 ease-out" 
            style={{ width: `${Math.min(progresoPorcentaje, 100)}%` }}
          ></div>
        </div>
        <div className="text-[11px] text-[#555] mt-3">
          Faltan {xpRequerida - user.xp} XP para Nivel {user.nivel + 1}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-8">
        <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 flex flex-col items-center text-center">
          <div className="text-3xl text-[#E8FF3F] font-bold mb-1">{user.racha || 0}</div>
          <div className="text-[11px] text-[#666] uppercase tracking-wide">Racha actual</div>
        </div>
        <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-4 flex flex-col items-center text-center">
          <div className="text-3xl text-[#f0f0f0] font-bold mb-1">{mejorRacha}</div>
          <div className="text-[11px] text-[#666] uppercase tracking-wide">Mejor racha</div>
        </div>
      </div>

      {/* Mejores rachas */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-[11px] text-[#666] uppercase tracking-[0.08em]">Top 3 Históricas</span>
      </div>

      {topRachas.length === 0 ? (
        <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] border-dashed rounded-2xl p-5 text-center text-xs text-[#555] mb-8">
          Aún no tienes rachas históricas registradas.<br/><span className="text-[#888] mt-1 inline-block">¡Mantén tu racha actual para hacer historia!</span>
        </div>
      ) : (
        <div className="mb-8 flex flex-col gap-2.5">
          {topRachas.map((racha, index) => {
            const colores = ["text-[#E8FF3F]", "text-[#888]", "text-[#8a6b22]"];
            return (
              <div key={racha.id} className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-xl p-3.5 flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`text-xl font-bold ${colores[index] || "text-[#555]"}`}>#{index + 1}</div>
                  <div className="text-[13px] text-[#ccc] font-medium">{racha.dias} días consecutivos</div>
                </div>
                <div className="text-[10px] text-[#555] uppercase tracking-wider">
                  {new Date(racha.fin).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tokens de Redención */}
      <div className="flex justify-between items-center mb-4">
        <span className="text-[11px] text-[#666] uppercase tracking-[0.08em]">Tokens de redención</span>
      </div>
      <div className="bg-[#161616] border-[0.5px] border-[#2a2a2a] rounded-2xl p-5 flex items-center gap-4">
        <div className="flex gap-2">
          <div className="w-10 h-10 rounded-xl bg-[#1e2200] border-[0.5px] border-[#3a4400] flex items-center justify-center">
            <FontAwesomeIcon icon={faShieldHalved} className="text-[#E8FF3F] text-[16px]" />
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#1a1a1a] border-[0.5px] border-[#333] flex items-center justify-center opacity-30">
            <FontAwesomeIcon icon={faShieldHalved} className="text-[#555] text-[16px]" />
          </div>
        </div>
        <div className="text-[12px] text-[#666] leading-relaxed">
          <strong className="text-[#ccc] font-medium">{user.tokens || 1} tokens disponibles</strong><br/>
          <span className="text-[11px] text-[#555]">Próximo en 7 días de racha</span>
        </div>
      </div>
    </div>
  );
}