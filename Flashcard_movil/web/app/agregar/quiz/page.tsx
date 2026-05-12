"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../../../lib/api";
import Header from "../../components/Header";
import BottomNav from "../../components/BottomNav";

type Opcion = { A: string; B: string; C: string; D: string };
type Preg = { enunciado: string; opciones: Opcion; correcta: 'A'|'B'|'C'|'D' };

export default function CrearQuiz() {
  const router = useRouter();
  const [materia, setMateria] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [tiempo, setTiempo] = useState(30);
  const [preguntas, setPreguntas] = useState<Preg[]>([{ enunciado: "", opciones: { A: "", B: "", C: "", D: "" }, correcta: 'A' }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [editId, setEditId] = useState<number | null>(null);

  useEffect(() => {
    setPreguntas((prev) => {
      const next = [...prev];
      if (cantidad > next.length) {
        while (next.length < cantidad && next.length < 5) next.push({ enunciado: "", opciones: { A: "", B: "", C: "", D: "" }, correcta: 'A' });
      } else if (cantidad < next.length) {
        next.length = Math.max(1, cantidad);
      }
      return next;
    });
  }, [cantidad]);

  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => router.replace('/dashboard?saved=1'), 1200);
      return () => clearTimeout(t);
    }
  }, [toast, router]);

  const usuarioId = typeof window !== 'undefined' ? Number(localStorage.getItem('userId') || 0) : 0;

  // Modo edición si hay ?id=
  useEffect(() => {
    const params = new URLSearchParams(typeof window !== 'undefined' ? window.location.search : '');
    const eid = Number(params.get('id') || 0);
    if (!eid) return;
    setEditId(eid);
    api.get(`/quiz/${eid}?usuarioId=${usuarioId}`).then(r => {
      setMateria(r.data.materia);
      setTiempo(r.data.tiempoPorPregunta);
      setCantidad(r.data.preguntas.length);
      setPreguntas(r.data.preguntas.map((p:any)=>({ enunciado: p.enunciado, opciones: p.opciones, correcta: p.correcta })));
    }).catch(()=>{});
  }, [usuarioId]);

  const validar = () => {
    if (!materia.trim()) return 'La materia es obligatoria';
    if (cantidad < 1 || cantidad > 5) return 'La cantidad de preguntas debe ser entre 1 y 5';
    if (tiempo < 5 || tiempo > 120) return 'El tiempo por pregunta debe ser entre 5 y 120 segundos';
    for (const [i, p] of preguntas.entries()) {
      if (!p.enunciado.trim()) return `La pregunta ${i+1} requiere enunciado`;
      const vals = Object.values(p.opciones);
      if (vals.some(v => !v || !v.trim())) return `Completa todas las opciones en la pregunta ${i+1}`;
      if (!['A','B','C','D'].includes(p.correcta)) return `Selecciona la respuesta correcta en la pregunta ${i+1}`;
    }
    return null;
  }

  const guardar = async () => {
    setError(null);
    const err = validar();
    if (err) { setError(err); return; }
    setLoading(true);
    try {
      if (editId) {
        await api.put('/quiz', { documentoId: editId, usuarioId, materia, cantidadPreguntas: cantidad, tiempoPorPregunta: tiempo, preguntas });
      } else {
        await api.post('/quiz', { usuarioId, materia, tipo: 'Quiz', cantidadPreguntas: cantidad, tiempoPorPregunta: tiempo, preguntas });
      }
      setToast('Guardado con éxito');
    } catch (e:any) {
      setError(e?.response?.data?.message || 'No se pudo guardar el quiz');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] min-h-[852px] bg-white rounded-[24px] border border-black/10 shadow flex flex-col overflow-hidden">
        <Header />
        <div className="p-5 flex-1">
          <h1 className="text-2xl font-semibold mb-4 text-[#5A21CC]">Crear Flashcard (Quiz)</h1>
          <div className="space-y-4">
            <div>
              <label className="block text-[14px] font-medium text-zinc-800 mb-1">Nombre de la materia</label>
              <input value={materia} onChange={(e)=>setMateria(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[15px] placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-purple-600"
                placeholder="Matematicas" />
            </div>
            <div>
              <label className="block text-[14px] font-medium text-zinc-800 mb-1">Tipo de información</label>
              <select className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[15px] bg-zinc-100" value={'Quiz'} disabled>
                <option>Quiz</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[14px] font-medium text-zinc-800 mb-1">Cantidad de preguntas (1–5)</label>
                <input type="number" min={1} max={5} value={cantidad}
                  onChange={(e)=>setCantidad(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-purple-600" />
              </div>
              <div>
                <label className="block text-[14px] font-medium text-zinc-800 mb-1">Tiempo por pregunta (segundos)</label>
                <input type="number" min={5} max={120} value={tiempo}
                  onChange={(e)=>setTiempo(Number(e.target.value))}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-purple-600" />
              </div>
            </div>

            {preguntas.map((p, idx) => (
              <fieldset key={idx} className="rounded-2xl border border-gray-300 shadow-sm p-4">
                <legend className="text-[14px] font-semibold text-zinc-800">Pregunta {idx+1}</legend>
                <input value={p.enunciado} onChange={(e)=>{
                  const next=[...preguntas]; next[idx].enunciado=e.target.value; setPreguntas(next);
                }} placeholder="Enunciado"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 text-[15px] placeholder:text-zinc-400 outline-none focus:ring-2 focus:ring-purple-600 mb-3" />
                {(['A','B','C','D'] as const).map(opt => (
                  <div key={opt} className="flex items-center gap-3 rounded-xl border border-gray-300 px-3 py-2 mb-2 focus-within:ring-2 focus-within:ring-purple-600">
                    <span className="w-5 text-sm font-medium text-zinc-700">{opt}</span>
                    <input className="flex-1 outline-none text-[15px] placeholder:text-zinc-400" value={p.opciones[opt]} onChange={(e)=>{
                      const next=[...preguntas]; (next[idx].opciones as any)[opt]=e.target.value; setPreguntas(next);
                    }} placeholder={`Opción ${opt}`} />
                    <label className="flex items-center gap-1 pl-2">
                      <input type="radio" className="size-4 accent-[#7C00FF]" name={`corr-${idx}`} checked={p.correcta===opt} onChange={()=>{
                        const next=[...preguntas]; next[idx].correcta=opt; setPreguntas(next);
                      }} />
                      <span className="text-xs text-zinc-500">Correcta</span>
                    </label>
                  </div>
                ))}
              </fieldset>
            ))}

            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
            <button onClick={guardar} disabled={loading}
              className="w-full bg-[#7C00FF] hover:brightness-110 text-white rounded-2xl px-5 py-3 text-[16px]">
              {loading ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
        </div>

        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-md shadow">
            {toast}
          </div>
        )}
        <BottomNav />
      </div>
    </main>
  );
}

