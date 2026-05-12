"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import api from "../../../../lib/api";
import BottomNav from "../../../components/BottomNav";

type Card = { id: number; pregunta: string; respuesta: 'A'|'B'|'C'|'D'; opciones: {A:string;B:string;C:string;D:string} };

export default function PlayQuiz() {
  const params = useParams();
  const documentoId = Number(params.documentoId);
  const [cards, setCards] = useState<Card[] | null>(null);
  const [tiempo, setTiempo] = useState(30);
  const [idx, setIdx] = useState(0);
  const [left, setLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<null | 'A'|'B'|'C'|'D'>(null);
  const [marks, setMarks] = useState<number[]>([]);
  const [results, setResults] = useState<Array<'pending'|'correct'|'wrong'>>([]);

  useEffect(() => {
    const userId = typeof window !== 'undefined' ? Number(localStorage.getItem('userId')||0) : 0;
    api.get(`/quiz/${documentoId}?usuarioId=${userId}`).then(r => {
      setTiempo(r.data.tiempoPorPregunta || 30);
    }).catch(()=>{});
    api.get(`/flashcards?documentoId=${documentoId}`).then(r => {
      const list: Card[] = r.data.map((f: any) => ({ id: f.id, pregunta: f.pregunta, respuesta: f.respuesta, opciones: JSON.parse(f.tema || '{}') }));
      setCards(list);
      setResults(new Array(list.length).fill('pending'));
    });
  }, [documentoId]);

  useEffect(() => { setLeft(tiempo); setSelected(null); }, [idx, tiempo]);

  useEffect(() => {
    const t = setInterval(() => setLeft(l => Math.max(0, l-1)), 1000);
    return () => clearInterval(t);
  }, []);

  const current = useMemo(() => (cards ? cards[idx] : null), [cards, idx]);

  const submit = async (opt: 'A'|'B'|'C'|'D'|null) => {
    if (!current) return;
    const correct = current.respuesta;
    const acierto = !!opt && opt === correct;
    if (acierto) setScore(s => s+1);
    try {
      const userId = typeof window !== 'undefined' ? Number(localStorage.getItem('userId')||0) : 0;
      await api.post('/progreso', { usuarioId: userId, flashcardId: current.id, acierto });
    } catch {}
    setResults(prev => { const copy = [...prev]; copy[idx] = acierto ? 'correct' : 'wrong'; return copy; });
    if (idx + 1 < (cards?.length || 0)) setIdx(i => i+1); else setIdx(cards!.length);
  };

  useEffect(() => {
    if (!current) return;
    if (left === 0) submit(selected);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  if (!cards) return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] min-h-[852px] bg-white rounded-[24px] border border-black/10 shadow flex flex-col overflow-hidden">
        <div className="px-5 pt-4 pb-3" style={{background: 'linear-gradient(180deg, #7B2FFF 0%, #7C00FF 100%)'}}>
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Flash-Card</h2>
            <div className="bg-black text-white text-sm px-3 py-1 rounded-full">⏱ --:--</div>
          </div>
        </div>
        <div className="p-5">Cargando…</div>
        <BottomNav />
      </div>
    </main>
  );

  if (!current) return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] min-h-[852px] bg-white rounded-[24px] border border-black/10 shadow flex flex-col overflow-hidden">
        <div className="px-5 pt-4 pb-3" style={{background: 'linear-gradient(180deg, #7B2FFF 0%, #7C00FF 100%)'}}>
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Flash-Card</h2>
            <div className="bg-black text-white text-sm px-3 py-1 rounded-full">⏱ 00:00</div>
          </div>
        </div>
        <div className="p-5">
          <h1 className="text-xl font-semibold mb-2">Finalizado</h1>
          <p>Puntuación: {score}/{cards.length}</p>
          <a href="/dashboard" className="inline-block mt-4 bg-[#7C00FF] text-white rounded px-4 py-2">Volver al inicio</a>
        </div>
        <BottomNav />
      </div>
    </main>
  );

  const opts: Array<'A'|'B'|'C'|'D'> = ['A','B','C','D'];

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] min-h-[852px] bg-white rounded-[24px] border border-black/10 shadow flex flex-col overflow-hidden">
        {/* Encabezado del juego con morado y timer */}
        <div className="px-5 pt-4 pb-3" style={{background: 'linear-gradient(180deg, #7B2FFF 0%, #7C00FF 100%)'}}>
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Flash-Card</h2>
            <div className="bg-black text-white text-sm px-3 py-1 rounded-full">⏱ {Math.floor(left/60)}:{(left%60).toString().padStart(2,'0')}</div>
          </div>
        </div>

        <div className="p-5 flex-1">
          {/* Progreso por pregunta */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {cards.map((_, i) => {
              const state = results[i] ?? 'pending';
              const isCurrent = i === idx;
              let cls = 'bg-gray-200 text-gray-800';
              if (state === 'correct') cls = 'bg-[#00C851] text-white';
              if (state === 'wrong') cls = 'bg-[#FF4444] text-white';
              if (isCurrent) cls = 'bg-[#7B2FFF] text-white';
              return <div key={i} className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${cls}`}>{i+1}</div>;
            })}
          </div>

          {/* Enunciado */}
          <p className="text-[16px] text-[#2E2E2E] text-center mb-3">{current.pregunta}</p>

          {/* Opciones */}
          <div className="space-y-2">
            {opts.map(k => {
              const isSelected = selected === k;
              const base = 'w-full rounded-2xl border px-4 py-3 text-left shadow-sm transition-colors';
              const color = isSelected ? 'bg-[#7B2FFF] text-white border-transparent' : 'bg-white text-[#2E2E2E] border-gray-300 hover:bg-[#EEE6FF]';
              return (
                <button key={k} onClick={() => setSelected(k)} className={`${base} ${color}`}>
                  <span className="font-medium mr-2">{k}.</span>{current.opciones[k]}
                </button>
              );
            })}
          </div>

          {/* Guardar/Marcar */}
          <div className="mt-3">
            <button
              type="button"
              onClick={() => setMarks((m)=> m.includes(current.id) ? m.filter(id=>id!==current.id) : [...m, current.id])}
              className="text-zinc-700 text-sm"
            >
              {marks.includes(current.id) ? '📑 Marcada' : '📑 Guardar'}
            </button>
          </div>

          {/* Acción Siguiente/Finalizar */}
          <div className="mt-4">
            <button
              disabled={!selected}
              onClick={() => submit(selected)}
              className={`w-full rounded-2xl px-5 py-3 text-black font-semibold shadow ${selected ? 'bg-[#FFD43B]' : 'bg-[#FFD43B] opacity-60'}`}
            >
              {idx + 1 === cards.length ? 'Finalizar' : 'Siguiente'}
            </button>
          </div>
        </div>

        <BottomNav />
      </div>
    </main>
  );
}

