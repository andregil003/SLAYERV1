"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

export default function LoginPage() {
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    
    if (res?.error) setError("Credenciales incorrectas");
    else window.location.href = "/dashboard";
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] p-6 font-sans">
      <div className="w-16 h-16 bg-[#E8FF3F] rounded-2xl flex items-center justify-center mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
        </svg>
      </div>
      <h1 className="text-[26px] text-[#f0f0f0] font-medium text-center mb-2 leading-tight">
        Forge your<br />daily grind.
      </h1>
      <p className="text-[13px] text-[#666] text-center mb-10 leading-relaxed">
        Rutinas, tasks y progreso real.<br />Sin excusas. Sin falsa motivación.
      </p>

      {!showEmailForm ? (
        <>
          <button
            onClick={() => signIn("google", { callbackUrl: "/onboarding" })}
            className="w-full max-w-[320px] p-[14px] rounded-xl bg-white text-[#0a0a0a] text-[14px] font-medium border-none cursor-pointer flex items-center justify-center gap-[10px] mb-[10px]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z"/>
            </svg>
            Continuar con Google
          </button>
          
          <button 
            onClick={() => setShowEmailForm(true)}
            className="w-full max-w-[320px] p-[14px] rounded-xl bg-[#161616] text-[#ccc] text-[14px] border-[0.5px] border-[#2a2a2a] cursor-pointer hover:bg-[#1a1a1a] transition-colors flex items-center justify-center gap-2"
          >
            <FontAwesomeIcon icon={faEnvelope} />
            Correo electrónico
          </button>
        </>
      ) : (
        <form onSubmit={handleEmailLogin} className="w-full max-w-[320px] flex flex-col gap-3">
          <input 
            type="email" placeholder="Correo" value={email} onChange={e => setEmail(e.target.value)} required
            className="w-full p-[14px] rounded-xl bg-[#161616] border-[0.5px] border-[#2a2a2a] text-[#f0f0f0] text-[14px] focus:outline-none focus:border-[#E8FF3F]"
          />
          <input 
            type="password" placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required
            className="w-full p-[14px] rounded-xl bg-[#161616] border-[0.5px] border-[#2a2a2a] text-[#f0f0f0] text-[14px] focus:outline-none focus:border-[#E8FF3F]"
          />
          {error && <div className="text-[#FF4A4A] text-[12px]">{error}</div>}
          
          <button type="submit" className="w-full p-[14px] rounded-xl bg-[#E8FF3F] text-[#0a0a0a] text-[14px] font-medium mt-2">
            Iniciar sesión
          </button>
          <button type="button" onClick={() => setShowEmailForm(false)} className="text-[12px] text-[#666] mt-4 hover:text-[#ccc]">
            Volver a opciones
          </button>
        </form>
      )}

      <div className="text-[11px] text-[#444] text-center mt-6">
        Al continuar aceptás los términos de uso.
      </div>
    </div>
  );
}