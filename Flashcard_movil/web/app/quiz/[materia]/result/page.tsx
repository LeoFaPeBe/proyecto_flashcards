"use client";
import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type OptKey = "a" | "b" | "c" | "d";
type StoredOption = { key: OptKey; text: string };
type StoredQuestion = {
  id: number;
  text: string;
  options: StoredOption[];
  correct: OptKey;
  selected: OptKey | null;
};
type Attempt = {
  materia: string;
  at: number;
  total: number;
  correctCount: number;
  timeUsed: number;
  userId?: string | null;
  questions: StoredQuestion[];
};

const fmtTime = (s: number) => {
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(1, "0")}:${String(ss).padStart(2, "0")}`;
};

export default function QuizResult() {
  const router = useRouter();
  const { materia } = useParams<{ materia: string }>();
  const [attempt, setAttempt] = useState<Attempt | null>(null);

  useEffect(() => {
    try {
      const key = `quiz:${materia}:last`;
      const raw = typeof window !== "undefined" ? localStorage.getItem(key) : null;
      if (raw) setAttempt(JSON.parse(raw));
    } catch (e) {
      console.error("Error leyendo resultados:", e);
    }
  }, [materia]);

  const stats = useMemo(() => {
    if (!attempt) return { correct: 0, wrong: 0, blank: 0, percent: 0 };
    const correct = attempt.correctCount;
    const blank = attempt.questions.filter((q) => q.selected == null).length;
    const wrong = attempt.total - correct - blank;
    const percent = Math.round((correct / attempt.total) * 100);
    return { correct, wrong, blank, percent };
  }, [attempt]);

  if (!attempt) {
    return (
      <main className="min-h-screen w-full flex items-center justify-center bg-gradiente-to-b from-[#8419FF] to-[#7C00FF]">
        <div className="w-[392px] h-[852px] bg-white rounded-[36px] border-[3px] border-black flex flex-col items-center justify-center gap-4 px-6">
          <p className="text-center">No encontré resultados guardados para esta materia.</p>
          <div className="flex gap-3">
            <button
              onClick={() => router.replace(`/quiz/${materia}`)}
              className="px-4 py-2 rounded-xl text-white from-[#8419FF]]"
            >
              Volver a intentar
            </button>
            <button
              onClick={() => router.replace("/dashboard")}
              className="px-4 py-2 rounded-xl border border-zinc-300"
            >
              Ir al inicio
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center from-[#8419FF]">
      <div className="w-[392px] h-[852px] from-[#8419FF] rounded-[36px] border-[3px] border-black overflow-hidden relative flex flex-col">
        {/* Header */}
        <div className="p-4 border-b from-[#8419FF] bg-white/90">
          <div className="flex items-center justify-between ">
            <button
              onClick={() => router.replace(`/quiz/${materia}`)}
              className="text-zinc-700"
              aria-label="Volver"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold">Resultados</h1>
            <div />
          </div>
        </div>

        {/* Resumen */}
        <div className="px-5 pt-5">
          <div className="rounded-2xl bg-zinc-50 border p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-zinc-500">Puntaje</p>
                <p className="text-3xl font-bold">{stats.percent}%</p>
                <p className="text-xs text-zinc-500 mt-1">Tiempo: {fmtTime(attempt.timeUsed)}</p>
              </div>
              <div className="text-right text-sm">
                <p className="text-green-700">
                  ✔ Correctas: <span className="font-semibold">{stats.correct}</span>
                </p>
                <p className="text-red-700">
                  ✖ Incorrectas: <span className="font-semibold">{stats.wrong}</span>
                </p>
                <p className="text-zinc-600">
                  • En blanco: <span className="font-semibold">{stats.blank}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Botones */}
          <div className="flex gap-3 mt-4">
            <button
              onClick={() => router.replace(`/quiz/${materia}`)}
              className="flex-1 py-3 rounded-xl bg-[#7C00FF] text-white font-semibold"
            >
              Reintentar
            </button>
            <button
              onClick={() => router.replace("/dashboard")}
              className="flex-1 py-3 rounded-xl border border-zinc-300 font-semibold"
            >
              Ir al inicio
            </button>
          </div>
        </div>

        {/* Detalle por pregunta */}
        <div className="px-5 mt-4 pb-24 overflow-y-auto">
          {attempt.questions.map((q, i) => {
            const sel = q.selected;
            const ok = sel === q.correct;

            const Chip = ({ txt, cls }: { txt: string; cls: string }) => (
              <span className={`px-2 py-0.5 rounded text-xs ${cls}`}>{txt}</span>
            );

            const AnswerLine = ({ optKey }: { optKey: OptKey | null }) => {
              if (optKey == null) return <span className="text-zinc-500">No respondida</span>;
              const op = q.options.find((o) => o.key === optKey)!;
              return (
                <span className="font-medium">
                  <span className="mr-1">{op.key}.</span>
                  {op.text}
                </span>
              );
            };

            return (
              <div key={q.id} className="mb-3 rounded-2xl border bg-white overflow-hidden">
                {/* Enunciado */}
                <div className="px-4 py-3 border-b flex items-center justify-between">
                  <p className="font-medium">
                    #{i + 1} — {q.text}
                  </p>
                  {ok ? (
                    <Chip txt="Correcta" cls="bg-green-100 text-green-700" />
                  ) : sel == null ? (
                    <Chip txt="En blanco" cls="bg-zinc-100 text-zinc-600" />
                  ) : (
                    <Chip txt="Incorrecta" cls="bg-red-100 text-red-700" />
                  )}
                </div>

                {/* Respuestas */}
                <div className="p-3 space-y-2">
                  {/* Tu respuesta */}
                  <div
                    className={`px-3 py-2 rounded-md border flex items-center justify-between ${
                      sel == null
                        ? "border-zinc-200 bg-zinc-50 text-zinc-600"
                        : ok
                        ? "border-green-300 bg-green-50 text-green-800"
                        : "border-red-300 bg-red-50 text-red-800"
                    }`}
                  >
                    <span>
                      Tu respuesta: <AnswerLine optKey={sel} />
                    </span>
                    {sel != null && (
                      <span className="text-xs font-semibold">{ok ? "✔" : "✖"}</span>
                    )}
                  </div>

                  {/* Correcta */}
                  <div className="px-3 py-2 rounded-md border border-emerald-300 bg-emerald-50 text-emerald-800 flex items-center justify-between">
                    <span>
                      Respuesta correcta: <AnswerLine optKey={q.correct} />
                    </span>
                    <span className="text-xs font-semibold">✔</span>
                  </div>

                  {/* (opcional) Ver todas */}
                  <details className="mt-1">
                    <summary className="cursor-pointer text-xs text-zinc-500">
                      Ver todas las opciones
                    </summary>
                    <div className="mt-2 space-y-1">
                      {q.options.map((op) => {
                        const isSel = sel === op.key;
                        const isCor = q.correct === op.key;
                        let cls = "border-zinc-200 bg-white text-zinc-700";
                        if (isCor) cls = "border-green-300 bg-green-50 text-green-800";
                        if (isSel && !isCor) cls = "border-red-300 bg-red-50 text-red-800";
                        if (isSel && isCor) cls = "border-emerald-300 bg-emerald-50 text-emerald-800";
                        return (
                          <div
                            key={op.key}
                            className={`px-3 py-2 rounded-md border ${cls} flex items-center justify-between`}
                          >
                            <span>
                              <span className="font-semibold mr-1">{op.key}.</span>
                              {op.text}
                            </span>
                            <div className="text-xs flex gap-1">
                              {isSel && <span>Elegida</span>}
                              {isCor && <span>Correcta</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                </div>
              </div>
            );
          })}
        </div>

        {/* Notch */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-2 w-[130px] h-1.5 rounded-full bg-black/60" />
      </div>
    </main>
  );
}
