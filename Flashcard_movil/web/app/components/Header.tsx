"use client";
import { useEffect, useState } from "react";

export default function Header() {
  const [name, setName] = useState<string>("Usuario");
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const n = localStorage.getItem("userName") || "Usuario";
      setName(n);
    }
  }, []);

  const doLogout = () => {
    try {
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      localStorage.removeItem("userName");
    } catch {}
    window.location.href = "/login";
  };

  return (
    <header className="px-5 pt-6 pb-4 text-white relative" style={{
      background: "linear-gradient(180deg, #8419FF 0%, #7C00FF 100%)",
    }}>
      <div className="flex items-center justify-between">
        <h1 className="text-[20px] font-semibold">{name}</h1>
        <button onClick={() => setShowConfirm(true)} className="text-sm opacity-95 hover:opacity-100">Cerrar sesión</button>
      </div>
      {showConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-6">
          <div className="bg-white rounded-2xl p-5 w-full max-w-sm shadow-xl">
            <h3 className="text-lg font-semibold text-zinc-900">Cerrar sesión</h3>
            <p className="text-sm text-zinc-600 mt-2">¿Desea cerrar sesión?</p>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowConfirm(false)} className="px-4 py-2 rounded-lg bg-zinc-200 text-zinc-900">Cancelar</button>
              <button onClick={doLogout} className="px-4 py-2 rounded-lg bg-[#7B2FFF] text-white font-semibold">Cerrar sesión</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
