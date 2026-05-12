"use client";
import { useState } from "react";
import Link from "next/link";
import api from "../../lib/api";

export default function Practica() {
  const [status, setStatus] = useState<string>("");

  const crearEjemplo = async () => {
    setStatus("Creando documento...");
    try {
      const userId = typeof window !== 'undefined' ? Number(localStorage.getItem('userId') || 1) : 1;
      const doc = await api.post("/documentos", { usuarioId: userId, nombre: "Mi Doc", tipo: "texto" });
      const documentoId = doc.data.id;
      setStatus(`Documento ${documentoId} creado. Generando flashcards...`);
      await api.post("/flashcards/generar", { documentoId });
      setStatus(`Listo. Se generaron flashcards para el documento ${documentoId}.`);
    } catch (e:any) {
      setStatus("Necesitas iniciar sesión y tener token válido. Error al crear/generar.");
      console.error(e);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      <div className="w-[392px] h-[852px] bg-white rounded-[24px] border border-black/10 shadow p-6 flex flex-col">
        <h1 className="text-xl font-semibold mb-2">Agregar</h1>
        <p className="text-sm text-zinc-700 mb-4">Crea un documento de ejemplo y genera flashcards.</p>
        <button onClick={crearEjemplo} className="bg-[#7C00FF] text-white rounded px-4 py-2 mb-3">Crear ejemplo</button>
        <p className="text-sm text-zinc-800 whitespace-pre-line">{status}</p>
        <div className="mt-auto pt-4">
          <Link href="/dashboard" className="underline text-zinc-800">Volver a inicio</Link>
        </div>
      </div>
    </main>
  );
}

