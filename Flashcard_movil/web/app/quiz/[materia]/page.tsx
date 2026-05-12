"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";

/* ================== Tipos ================== */
type OptKey = "a" | "b" | "c" | "d";
type Option = { key: OptKey; text: string };
type Question = { id: number; text: string; options: Option[]; correct: OptKey };

/* ================== Data de ejemplo ================== */
const QUIZ_DATA: Record<string, { titulo: string; preguntas: Question[] }> = {
  matematicas: {
    titulo: "Flash-Card · Matemáticas",
    preguntas: [
      { id: 12, text: "¿Cuál es el doble de 12?", options: [
        { key: "a", text: "10" }, { key: "b", text: "24" }, { key: "c", text: "22" }, { key: "d", text: "18" },
      ], correct: "b" },
      { id: 13, text: "¿Cuál es el valor de π (aprox)?", options: [
        { key: "a", text: "2.14" }, { key: "b", text: "3.14" }, { key: "c", text: "3.41" }, { key: "d", text: "2.71" },
      ], correct: "b" },
      { id: 14, text: "¿Cuál es la raíz cuadrada de 81?", options: [
        { key: "a", text: "8" }, { key: "b", text: "10" }, { key: "c", text: "9" }, { key: "d", text: "7" },
      ], correct: "c" },
      { id: 15, text: "Si x + 5 = 12, ¿x = ?", options: [
        { key: "a", text: "5" }, { key: "b", text: "6" }, { key: "c", text: "7" }, { key: "d", text: "8" },
      ], correct: "c" },
      { id: 16, text: "¿Cuál es 15% de 200?", options: [
        { key: "a", text: "20" }, { key: "b", text: "25" }, { key: "c", text: "30" }, { key: "d", text: "35" },
      ], correct: "c" },
    ],
  },
  fisica: {
    titulo: "Flash-Card · Física",
    preguntas: [
      { id: 1, text: "Unidad de fuerza en el SI:", options: [
        { key: "a", text: "Joule" }, { key: "b", text: "Pascal" }, { key: "c", text: "Newton" }, { key: "d", text: "Watt" },
      ], correct: "c" },
      { id: 2, text: "Velocidad =", options: [
        { key: "a", text: "Distancia / Tiempo" }, { key: "b", text: "Masa / Tiempo" }, { key: "c", text: "Fuerza / Área" }, { key: "d", text: "Energía / Tiempo" },
      ], correct: "a" },
      { id: 3, text: "Aceleración constante en caída libre (aprox):", options: [
        { key: "a", text: "9.8 m/s²" }, { key: "b", text: "6.67 m/s²" }, { key: "c", text: "3.14 m/s²" }, { key: "d", text: "1.6 m/s²" },
      ], correct: "a" },
    ],
  },
  programacion: {
    titulo: "Flash-Card · Programación",
    preguntas: [
      { id: 1, text: "¿Qué es un boolean?", options: [
        { key: "a", text: "Tipo de dato lógico" }, { key: "b", text: "Función" }, { key: "c", text: "Bucle" }, { key: "d", text: "Clase" },
      ], correct: "a" },
      { id: 2, text: "¿Qué imprime console.log(2+2)?", options: [
        { key: "a", text: "22" }, { key: "b", text: "4" }, { key: "c", text: "NaN" }, { key: "d", text: "undefined" },
      ], correct: "b" },
    ],
  },
  historia: {
    titulo: "Flash-Card · Historia",
    preguntas: [
      { id: 1, text: "¿En qué siglo empezó la Edad Moderna (aprox)?", options: [
        { key: "a", text: "Siglo XV" }, { key: "b", text: "Siglo XIII" }, { key: "c", text: "Siglo XIX" }, { key: "d", text: "Siglo X" },
      ], correct: "a" },
    ],
  },
  economia: {
    titulo: "Flash-Card · Economía",
    preguntas: [
      { id: 1, text: "La 'curva de demanda' suele tener pendiente:", options: [
        { key: "a", text: "Positiva" }, { key: "b", text: "Negativa" }, { key: "c", text: "Cero" }, { key: "d", text: "Indefinida" },
      ], correct: "b" },
    ],
  },
  "bases-de-datos": {
    titulo: "Flash-Card · Bases de datos",
    preguntas: [
      { id: 1, text: "¿Qué hace una clave primaria (PK)?", options: [
        { key: "a", text: "Permite valores nulos" }, { key: "b", text: "Identifica filas de forma única" }, { key: "c", text: "Almacena archivos binarios" }, { key: "d", text: "Cifra las contraseñas" },
      ], correct: "b" },
    ],
  },
  "diseno-ux-ui": {
    titulo: "Flash-Card · Diseño UX/UI",
    preguntas: [
      { id: 1, text: "Una heurística de Nielsen es:", options: [
        { key: "a", text: "Predecir costos" }, { key: "b", text: "Mostrar visibilidad del estado del sistema" }, { key: "c", text: "Optimizar bases de datos" }, { key: "d", text: "Compilar assets" },
      ], correct: "b" },
    ],
  },
};

/* ================== Página ================== */
export default function QuizMateria() {
  const router = useRouter();
  const { materia } = useParams<{ materia: string }>();

  const data = useMemo(() => QUIZ_DATA[materia], [materia]);
  const total = data?.preguntas.length ?? 0;

  // estado del quiz
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, OptKey | null>>({});
  const INITIAL_TIME = 90;
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const q = data?.preguntas[idx];

  // timer
  useEffect(() => {
    if (!data) return;
    timerRef.current = setInterval(() => setTimeLeft((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [data]);

  // --------- FIN DEL QUIZ: guarda e ir a resultados ----------
  const finish = () => {
    if (!data) return;

    const correctCount = data.preguntas.reduce((acc, qq) => {
      const sel = answers[qq.id];
      return acc + (sel === qq.correct ? 1 : 0);
    }, 0);

    const attempt = {
      materia,
      at: Date.now(),
      total: data.preguntas.length,
      correctCount,
      timeUsed: INITIAL_TIME - timeLeft,
      questions: data.preguntas.map((qq) => ({
        id: qq.id,
        text: qq.text,
        options: qq.options,
        correct: qq.correct,
        selected: answers[qq.id] ?? null,
      })),
    };

    try {
      localStorage.setItem(`quiz:${materia}:last`, JSON.stringify(attempt));
    } catch (e) {
      console.error("No se pudo guardar el intento:", e);
    }

    router.replace(`/quiz/${materia}/result`);
  };

  // si el tiempo se acaba -> finish
  useEffect(() => {
    if (timeLeft === 0) finish();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  if (!data || !q) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="w-[392px] h-[852px] bg-white rounded-[36px] border-[3px] border-black flex flex-col items-center justify-center gap-4">
          <p className="text-lg font-semibold">Materia no encontrada</p>
          <button
            onClick={() => router.push("/dashboard")}
            className="px-4 py-2 bg-[#7C00FF] text-white rounded-xl"
          >
            Volver al inicio
          </button>
        </div>
      </main>
    );
  }

  const minutes = String(Math.floor(timeLeft / 60)).padStart(1, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  const select = (key: OptKey) => setAnswers((prev) => ({ ...prev, [q.id]: key }));

  const next = () => {
    if (idx < total - 1) setIdx((i) => i + 1);
    else finish(); // <- al final, guardar & navegar
  };

  const circleState = (i: number) => {
    if (i < idx) return "done";
    if (i === idx) return "current";
    return "pending";
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-zinc-100">
      <div className="w-[392px] h-[852px] bg-white rounded-[36px] border-[3px] border-black overflow-hidden relative p-4">
        {/* top bar */}
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => router.back()} className="text-zinc-700" aria-label="Volver">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <div className="flex-1 mx-2">
            <div className="text-sm font-semibold">{data.titulo}</div>
          </div>
          <div className="px-2 py-1 text-white text-xs rounded-md bg-zinc-900">⏱ {minutes}:{seconds}</div>
        </div>

        {/* progress circles */}
        <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
          {data.preguntas.map((_, i) => {
            const st = circleState(i);
            const base = "w-8 h-8 rounded-full text-xs flex items-center justify-center border";
            const cls =
              st === "done"
                ? "bg-green-100 text-green-700 border-green-300"
                : st === "current"
                ? "bg-zinc-900 text-white border-zinc-900"
                : "bg-zinc-100 text-zinc-500 border-zinc-200";
            return (
              <div key={i} className={`${base} ${cls}`}>{i + 1}</div>
            );
          })}
        </div>

        {/* question */}
        <div className="text-center mb-4">
          <p className="text-zinc-700">{q.text}</p>
        </div>

        {/* options */}
        <div className="space-y-3">
          {q.options.map((op) => {
            const selected = answers[q.id] === op.key;
            return (
              <button
                key={op.key}
                onClick={() => select(op.key)}
                className={`w-full text-left px-4 py-3 rounded-md border transition
                  ${
                    selected
                      ? "bg-[#7C00FF] text-white border-[#7C00FF]"
                      : "bg-white text-zinc-700 border-zinc-200"
                  }`}
              >
                <span className="font-medium mr-1">{op.key}.</span> {op.text}
              </button>
            );
          })}
        </div>

        {/* bottom bar */}
        <div className="absolute left-0 right-0 bottom-0 p-4">
          <div className="flex items-center justify-between">
            <button className="text-sm text-zinc-500 flex items-center gap-2" onClick={() => alert("Próximamente: guardar pregunta en favoritos")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M6 4h12v16l-6-4-6 4V4z" stroke="currentColor" strokeWidth="2" />
              </svg>
              Guardar
            </button>

            <button
              onClick={next}
              className="px-5 py-3 bg-amber-400 hover:bg-amber-500 transition text-white font-semibold rounded-xl min-w-40"
            >
              {idx < total - 1 ? "Siguiente" : "Finalizar"}
            </button>
          </div>

          <div className="mx-auto mt-2 mb-1 h-1.5 w-[130px] rounded-full bg-black/60" />
        </div>
      </div>
    </main>
  );
}