"use client";
import { useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";

/** ---------- Datos de ejemplo (mismo formato que enviaste) ---------- */
type Tema = { titulo: string; subtitulo?: string; ejemplos?: string[] };
type Materia = { nombre: string; temas: Tema[] };

const MATERIAS: Materia[] = [
  {
    nombre: "Matemáticas",
    temas: [
      { titulo: "Sets", subtitulo: "Tipos de sets", ejemplos: ["Conjunto A, B", "A∪B", "A∩B"] },
      { titulo: "Funciones Trigonométricas", ejemplos: ["sen(x)", "cos(x)", "tan(x)"] },
      { titulo: "Ángulos", ejemplos: ["Agudo", "Recto", "Obtuso"] },
      { titulo: "Inducción a la Matemática", ejemplos: ["Base", "Paso inductivo"] },
      { titulo: "Números Complejos", ejemplos: ["a + bi", "|z|", "Conjugado"] },
      { titulo: "Expresiones Cuadráticas", ejemplos: ["ax²+bx+c", "Δ=b²-4ac"] },
      { titulo: "Inecuación Lineal", ejemplos: ["x+2>5", "≥, ≤"] },
    ],
  },
  {
    nombre: "Física",
    temas: [
      { titulo: "Cinemática", ejemplos: ["MRU", "MRUV", "Gráficas x–t"] },
      { titulo: "Dinámica", ejemplos: ["2ª Ley Newton", "F=ma"] },
      { titulo: "Trabajo y Energía", ejemplos: ["W=F·d", "E. Cinética"] },
    ],
  },
  {
    nombre: "Programación",
    temas: [
      { titulo: "Variables y Tipos", ejemplos: ["number", "string", "boolean"] },
      { titulo: "Estructuras de control", ejemplos: ["if/else", "for", "while"] },
      { titulo: "Funciones", ejemplos: ["params", "return", "arrow fn"] },
    ],
  },
  {
    nombre: "Historia",
    temas: [
      { titulo: "Edad Antigua", ejemplos: ["Mesopotamia", "Egipto"] },
      { titulo: "Edad Media", ejemplos: ["Feudalismo", "Cruzadas"] },
      { titulo: "Edad Moderna", ejemplos: ["Renacimiento", "Ilustración"] },
    ],
  },
  {
    nombre: "Economía",
    temas: [
      { titulo: "Oferta y Demanda", ejemplos: ["Desplazamientos", "Precio de equilibrio"] },
      { titulo: "Macroeconomía", ejemplos: ["PIB", "Inflación"] },
    ],
  },
  {
    nombre: "Bases de datos",
    temas: [
      { titulo: "Modelo Relacional", ejemplos: ["PK/FK", "Normalización"] },
      { titulo: "SQL Básico", ejemplos: ["SELECT", "JOIN", "GROUP BY"] },
    ],
  },
  {
    nombre: "Diseño UX/UI",
    temas: [
      { titulo: "Heurísticas de Nielsen", ejemplos: ["Feedback", "Prevención de errores"] },
      { titulo: "Wireframes", ejemplos: ["Low/High fidelity"] },
    ],
  },
];

/** Helpers */
const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function TemasPorMateria() {
  const router = useRouter();
  const { materia: materiaSlug } = useParams<{ materia: string }>();

  // índice inicial según el slug de la URL
  const initialIdx = useMemo(() => {
    const i = MATERIAS.findIndex((m) => slugify(m.nombre) === materiaSlug);
    return i >= 0 ? i : 0;
  }, [materiaSlug]);

  const [materiaIdx, setMateriaIdx] = useState(initialIdx);
  const [abiertos, setAbiertos] = useState<Record<string, boolean>>({});

  const materia = MATERIAS[materiaIdx];

  const toggleTema = (titulo: string) =>
    setAbiertos((prev) => ({ ...prev, [titulo]: !prev[titulo] }));

  // cuando el usuario cambia de tab, actualizamos la URL para mantener consistencia
  const onChangeTab = (i: number) => {
    setMateriaIdx(i);
    router.replace(`/flashcards/${slugify(MATERIAS[i].nombre)}`);
    setAbiertos({});
  };

  return (
    <main className="min-h-screen flex justify-center items-center bg-amber-50">
      <div
        className="
          w-[392px] h-[852px]
          bg-[#8419FF] rounded-[36px] border-[3px] border-black
          shadow-[0_20px_60px_rgba(0,0,0,0.35)]
          flex flex-col overflow-hidden relative
        "
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-2">
          <div className="flex items-center justify-between">
            <button onClick={() => router.back()} aria-label="Volver" className="text-white">
              <svg width="24" height="24" viewBox="0 0 24 24" className="fill-none stroke-white">
                <path d="M15 6l-6 6 6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <h2 className="text-white text-xl font-semibold">Temas</h2>
            <div className="flex gap-3 text-white/90">
              <svg width="22" height="22" viewBox="0 0 24 24" className="fill-none">
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <svg width="22" height="22" viewBox="0 0 24 24" className="fill-none">
                <path d="M6 9a6 6 0 1112 0c0 4 1.5 5 2 6H4c.5-1 2-2 2-6z" stroke="currentColor" strokeWidth="2" />
                <path d="M10 20a2 2 0 004 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* Tabs de materias – scroll horizontal sin scrollbar */}
          <div className="mt-3 overflow-x-auto no-scrollbar">
            <div className="flex gap-5 min-w-max">
              {MATERIAS.map((m, i) => (
                <button
                  key={m.nombre}
                  onClick={() => onChangeTab(i)}
                  className={`pb-2 text-sm font-semibold transition-colors border-b-2 ${
                    i === materiaIdx
                      ? "text-white border-white"
                      : "text-white/70 border-transparent hover:text-white"
                  }`}
                >
                  {m.nombre}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Contenido blanco con lista de temas */}
        <div className="bg-white flex-1 rounded-t-3xl px-4 py-4 overflow-y-auto">
          {materia.temas.map((t) => {
            const open = !!abiertos[t.titulo];
            return (
              <div key={t.titulo} className="mb-2 rounded-2xl border border-gray-200 bg-white shadow-sm">
                {/* Cabecera del tema */}
                <button
                  className="w-full flex items-center justify-between px-4 py-3"
                  onClick={() => toggleTema(t.titulo)}
                  aria-expanded={open}
                >
                  <div>
                    <p className="font-semibold text-gray-800">{t.titulo}</p>
                    {t.subtitulo && <p className="text-xs text-gray-500">{t.subtitulo}</p>}
                  </div>

                  {/* chevron */}
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    className={`transition-transform ${open ? "rotate-180" : ""}`}
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                {/* Cuerpo con ejemplos (acordeón) */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden px-4 pb-3">
                    {t.ejemplos && t.ejemplos.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {t.ejemplos.map((eje, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1.5 text-sm rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200"
                          >
                            {eje}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-zinc-500">Sin ejemplos por ahora.</p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Barra inferior (notch) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[130px] h-1.5 bg-black/70 rounded-full" />
      </div>
    </main>
  );
}
