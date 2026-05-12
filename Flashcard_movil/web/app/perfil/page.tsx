"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import api from "../../lib/api";

type QuizRow = { documentoId: number; nombre: string; preguntas: number; aciertos: number };
type Profile = {
  usuario: { id: number; nombre: string; email: string; fechaRegistro: string };
  totalFlashcards: number;
  quizzes: QuizRow[];
};

export default function Perfil() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [nombreGuardado, setNombreGuardado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) { router.replace("/login"); return; }
    const uid = Number(localStorage.getItem("userId") || 0);
    setNombreGuardado(localStorage.getItem("userName") || "Usuario");
    if (!uid) return;
    api.get(`/usuario/${uid}/profile`)
      .then(r => setProfile(r.data))
      .catch(() => setError("No se pudo cargar el perfil"));
  }, [router]);

  const inicial = useMemo(() => {
    const base = profile?.usuario?.nombre || nombreGuardado || "U";
    return base.trim()[0]?.toUpperCase() || "U";
  }, [profile, nombreGuardado]);

  const miembroDesde = useMemo(() => {
    if (!profile?.usuario?.fechaRegistro) return "";
    const d = new Date(profile.usuario.fechaRegistro);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth()+1).padStart(2, '0');
    const yyyy = d.getFullYear();
    return `Miembro desde: ${dd}/${mm}/${yyyy}`;
  }, [profile]);

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] h-[852px] bg-white rounded-[24px] border border-black/10 shadow overflow-hidden flex flex-col">
        <Header />

        {/* Subtítulo con total de preguntas bajo el encabezado */}
        <div className="px-5 pt-2">
          <p className="text-[13px] text-white/90" style={{
            background: "linear-gradient(180deg, #8419FF 0%, #7C00FF 100%)",
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text'
          }}>
            {profile ? `${profile.totalFlashcards} preguntas` : ''}
          </p>
        </div>

        <section className="flex-1 px-5 py-5 overflow-y-auto">
          {/* Bloque 1 – Información del usuario */}
          <div className="w-full flex flex-col items-center">
            <div className="relative w-28 h-28 rounded-full overflow-hidden ring-4 ring-white shadow">
              <Image src="/avatar.png" alt="avatar" fill className="object-cover" onError={(e) => { (e.currentTarget as any).style.display = 'none'; }} />
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-400 to-fuchsia-500 text-white text-4xl font-bold">
                {inicial}
              </div>
            </div>
            <h2 className="mt-3 text-xl font-bold text-[#333333]">{profile?.usuario?.nombre || nombreGuardado || 'Usuario'}</h2>
            <p className="text-sm text-[#777777]">{profile?.usuario?.email || ''}</p>
            {miembroDesde && <p className="text-xs text-[#777777] mt-1">{miembroDesde}</p>}
          </div>

          <div className="my-4 border-t border-gray-200"></div>

          {/* Bloque 2 – Resumen de flashcards */}
          <div className="text-center">
            <h3 className="text-[16px] font-semibold text-[#2E2E2E]">Actividad en Flashcards</h3>
            <p className="mt-2 text-[14px] text-[#2E2E2E]">
              Cantidad total de flashcards creadas: {" "}
              <span className="inline-block px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: '#7B2FFF' }}>
                {profile?.totalFlashcards ?? 0} flashcards
              </span>
            </p>
          </div>

          <div className="my-4 border-t border-gray-200"></div>

          {/* Bloque 3 – Puntaje obtenido por Flashcard (por Quiz) */}
          <div>
            <h3 className="text-[16px] font-semibold text-[#2E2E2E] mb-2">Puntaje obtenido por Flashcard</h3>
            {!profile ? (
              <p className="text-zinc-700">Cargando…</p>
            ) : profile.quizzes.length === 0 ? (
              <p className="text-zinc-700">
                Aún no has creado ninguna flashcard. ¡Comienza ahora desde la sección Agregar!
              </p>
            ) : (
              <ul className="space-y-2">
                {profile.quizzes.map((q) => (
                  <li key={q.documentoId} className="border border-[#E0E0E0] rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <div className="text-[15px] font-medium text-[#2E2E2E]">{q.nombre}</div>
                      <div className="text-[12px] text-[#666666]">Puntaje: {q.aciertos}/{q.preguntas}</div>
                    </div>
                    {/* Semáforo visual simple según puntaje */}
                    <div className="flex items-center gap-2">
                      {(() => {
                        const ratio = q.preguntas > 0 ? q.aciertos / q.preguntas : 0;
                        const color = ratio >= 0.8 ? '#00C851' : ratio >= 0.5 ? '#FFD43B' : '#FF4444';
                        return <span className="w-3.5 h-3.5 inline-block rounded-full" style={{ backgroundColor: color }} />;
                      })()}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </section>
        <div className="mt-auto">
          <BottomNav />
        </div>
      </div>
    </main>
  );
}

