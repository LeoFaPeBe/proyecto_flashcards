"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const goStart = () => router.push("/login");

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      {/* 📱 Contenedor del “celular” */}
      <div
        className="
          w-[392px] h-[852px]
          bg-[#8419FF]
          rounded-[36px] border-[3px] border-black
          shadow-[0_20px_60px_rgba(0,0,0,0.35)]
          flex flex-col items-center justify-between
          px-6 py-10 relative overflow-hidden
        "
      >
        {/* 🔹 Título */}
        <h1 className="text-[36px] font-bold text-black mt-6 mb-6">
          Flash Cards
        </h1>

        {/* 🔹 Imagen */}
        <div className="w-full flex justify-center mb-4">
          <div className="relative w-[300px] h-[180px] rounded-[20px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
            <Image
              src="/portada.jpg"
              alt="Flash Cards portada"
              fill
              className="object-cover rounded-[20px]"
              priority
            />
          </div>
        </div>

        {/* 🔹 Descripción */}
        <p className="text-center text-black/90 text-[15px] max-w-[300px]">
          Aprende jugando y mejora tu memoria con tarjetas interactivas
        </p>

        {/* 🔹 Botón */}
        <button
          onClick={goStart}
          className="
            w-[85%] h-[55px]
            bg-white text-black font-semibold text-[17px]
            rounded-full mt-10
            shadow-[0_0_25px_rgba(255,255,255,0.8)]
            hover:shadow-[0_0_40px_rgba(255,255,255,1)]
            transition
          "
        >
          Iniciar
        </button>

        {/* 🔹 Barra inferior (notch) */}
        <div
          className="
            absolute bottom-3 left-1/2 -translate-x-1/2
            w-[130px] h-1.5
            bg-black/70 rounded-full
          "
        ></div>
      </div>
</main>
);
}
