"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import api from "../../lib/api";

export default function Register() {
  const router = useRouter();
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const modalBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (showModal) {
      const t = setTimeout(() => gotoLogin(), 3500);
      modalBtnRef.current?.focus();
      return () => clearTimeout(t);
    }
  }, [showModal]);

  const gotoLogin = () => router.replace("/login");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.post("/usuario/register", { nombre, email, password });
      setShowModal(true);
    } catch (err: any) {
      if (err?.response?.status === 409) setError("El correo ya está registrado");
      else setError("No se pudo registrar. Verifica los datos.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] h-[852px] bg-[#8419FF] rounded-[36px] border-[3px] border-black shadow-[0_20px_60px_rgba(0,0,0,0.35)] flex flex-col items-center justify-between px-6 py-8 relative overflow-hidden">
        {/* Hero */}
        <div className="w-full flex justify-center mt-4">
          <div className="relative w-[300px] h-[190px] rounded-[22px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
            <Image src="/flashcard.jpg" alt="Register portada" fill className="object-cover" priority />
          </div>
        </div>

        {/* Card */}
        <div className="w-full">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full">
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-800 mb-1">Nombre</label>
                <input
                  type="text"
                  placeholder="Tu nombre completo"
                  onChange={(e) => setNombre(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-800 mb-1">Correo</label>
                <input
                  type="email"
                  placeholder="example@prueba.com"
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
                {error && <p className="text-sm text-red-600 mt-1" role="alert">{error}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-zinc-800 mb-1">Contraseña</label>
                <input
                  type="password"
                  placeholder=""
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#7C00FF] text-white py-3 rounded-xl font-semibold hover:brightness-110 transition disabled:opacity-60"
                aria-busy={loading}
              >
                {loading ? 'Registrando…' : 'Registrarme'}
              </button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-zinc-800 text-sm">
                ¿Ya tienes cuenta?{" "}
                <a href="/login" className="text-purple-600 font-semibold underline">Inicia sesión</a>
              </p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[130px] h-1.5 bg-black/70 rounded-full" />

        {/* Modal de éxito */}
        {showModal && (
          <div
            className="absolute inset-0 bg-black/50 flex items-center justify-center"
            role="dialog" aria-modal="true" aria-labelledby="dialog-title" aria-describedby="dialog-desc"
            onKeyDown={(e) => { if (e.key === 'Escape') setShowModal(false); }}
          >
            <div className="bg-white rounded-xl shadow p-6 w-[320px] text-center">
              <h2 id="dialog-title" className="text-lg font-semibold mb-2">Usuario creado</h2>
              <p id="dialog-desc" className="text-sm text-zinc-700 mb-4">Tu cuenta fue creada exitosamente. Ahora inicia sesión para continuar.</p>
              <button
                ref={modalBtnRef}
                onClick={gotoLogin}
                className="px-4 py-2 bg-[#7C00FF] text-white rounded-md"
                autoFocus
              >
                Aceptar
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
