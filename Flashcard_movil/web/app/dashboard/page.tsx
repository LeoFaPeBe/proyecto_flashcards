"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../../lib/api";
import Header from "../components/Header";
import BottomNav from "../components/BottomNav";
import OrderDropdown from "../components/OrderDropdown";

type Item = {
  documentoId: number;
  materia: string;
  tipo: 'Quiz';
  cantidadPreguntas: number;
  tiempoPorPregunta: number;
  fecha?: string;
  creadorNombre?: string;
  creadorId?: number;
  isOwner?: boolean;
};

export default function Dashboard() {
  const [own, setOwn] = useState<Item[] | null>(null);
  const [visible, setVisible] = useState<Item[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [order, setOrder] = useState<'desc'|'asc'>("desc");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const userId = typeof window !== 'undefined' ? Number(localStorage.getItem('userId')||0) : 0;
    if (!userId) { setOwn([]); setVisible([]); return; }
    api.get(`/quiz/by-user?usuarioId=${userId}`)
      .then(r => { setOwn(r.data); })
      .catch(()=> setError('No se pudieron cargar tus flashcards'));
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    if (sp.get('saved') === '1') {
      setToast('Guardado con éxito');
      const url = new URL(window.location.href);
      url.searchParams.delete('saved');
      window.history.replaceState({}, '', url.toString());
      const t = setTimeout(() => setToast(null), 2000);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const run = async () => {
      const userId = Number(localStorage.getItem('userId')||0);
      const term = q.trim();
      try {
        if (term) {
          const r = await api.get(`/quiz/search?q=${encodeURIComponent(term)}&usuarioId=${userId}`);
          const list: Item[] = r.data || [];
          list.sort((a,b) => {
            const va = a.fecha ? new Date(a.fecha).getTime() : a.documentoId;
            const vb = b.fecha ? new Date(b.fecha).getTime() : b.documentoId;
            return order === 'desc' ? vb - va : va - vb;
          });
          setVisible(list);
        } else {
          const list = [...(own||[])];
          list.sort((a,b) => {
            const va = a.fecha ? new Date(a.fecha).getTime() : a.documentoId;
            const vb = b.fecha ? new Date(b.fecha).getTime() : b.documentoId;
            return order === 'desc' ? vb - va : va - vb;
          });
          setVisible(list);
        }
      } catch {
        setError('No se pudo buscar');
      }
    };
    run();
  }, [own, q, order]);

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] h-[852px] bg-white rounded-[24px] border border-black/10 shadow flex flex-col overflow-hidden">
        <Header />
        <div className="px-5 pt-3 pb-1">
          <div className="flex gap-2 flex-wrap">
            <input
              value={q}
              onChange={(e)=>setQ(e.target.value)}
              placeholder="Buscar materia…"
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-[15px] placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-[#7B2FFF]"
            />
            <OrderDropdown value={order} onChange={setOrder} />
          </div>
        </div>
        <section className="flex-1 bg-white px-5 pt-4 pb-24 overflow-y-auto">
          {visible === null ? (
            <p className="text-zinc-700">Cargando…</p>
          ) : visible.length === 0 ? (
            <div className="text-center text-zinc-700">
              <p className="mb-3">Aún no tienes flashcards creadas.</p>
              <Link href="/agregar/quiz" className="inline-block bg-[#7C00FF] text-white rounded px-4 py-2">Crear nueva</Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {visible.map((it) => (
                <li key={it.documentoId} className="bg-white/95 rounded-xl shadow p-3 flex items-center justify-between gap-3">
                  <div className="flex-1">
                    <div className="font-medium text-zinc-900">{it.materia}</div>
                    <div className="text-xs text-zinc-600">Tipo: {it.tipo} • Preguntas: {it.cantidadPreguntas} • Tiempo: {it.tiempoPorPregunta}s{it.fecha ? ` • ${new Date(it.fecha).toLocaleDateString()}`: ''}</div>
                    {q.trim() && (
                      <div className="text-[11px] text-zinc-500">Creado por: {it.creadorNombre || '—'}</div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={`/quiz/play/${it.documentoId}`} className="px-3 py-1 rounded-full text-black text-sm bg-[#FFD43B] shadow">Jugar</Link>
                    {it.isOwner !== false && (
                      <>
                        <Link href={`/agregar/quiz?id=${it.documentoId}`} className="px-3 py-1 rounded-full text-black text-sm bg-[#E0CFFF] shadow">Editar</Link>
                        <button onClick={async()=>{
                          try {
                            const userId = Number(localStorage.getItem('userId')||0);
                            await api.delete(`/quiz/${it.documentoId}?usuarioId=${userId}`);
                            setOwn((prev)=> (prev||[]).filter(x=>x.documentoId!==it.documentoId));
                            setVisible((prev)=> (prev||[]).filter(x=>x.documentoId!==it.documentoId));
                          } catch {}
                        }} className="px-3 py-1 rounded-full text-white text-sm bg-red-600 shadow">Eliminar</button>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
          {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
        </section>
        <div className="mt-auto">
          <BottomNav />
        </div>
        {toast && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-md shadow">
            {toast}
          </div>
        )}
      </div>
    </main>
  );
}

