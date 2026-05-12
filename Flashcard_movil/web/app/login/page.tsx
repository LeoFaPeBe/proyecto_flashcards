"use client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import api from "../../lib/api";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/usuario/login", { email, password });
      localStorage.setItem("token", res.data.token);
      if (res.data?.user?.id) localStorage.setItem("userId", String(res.data.user.id));
      if (res.data?.user?.nombre) localStorage.setItem("userName", String(res.data.user.nombre));
      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Credenciales incorrectas o servidor no disponible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-amber-50">
      {/* Contenedor teléfono */}
      <div
        className="
          w-[392px] h-[852px]
          bg-[#8419FF]
          rounded-[36px] border-[3px] border-black
          shadow-[0_20px_60px_rgba(0,0,0,0.35)]
          flex flex-col items-center justify-between
          px-6 py-8 relative overflow-hidden
        "
      >
        {/* Imagen superior */}
        <div className="w-full flex justify-center mt-4">
          <div className="relative w-[300px] h-[190px] rounded-[22px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.3)]">
            <Image
              src="/Inicio.jpg"
              alt="Login portada"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Tarjeta de formulario */}
        <div className="w-full">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-zinc-800 mb-1">Correo</label>
                <input
                  type="email"
                  placeholder="example@prueba.com"
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-purple-600"
                  required
                />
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
              >
                {loading ? "Ingresando..." : "Iniciar sesión"}
              </button>
            </form>

            <div className="mt-4">
              <a href="#" className="underline text-zinc-900">¿Olvidó contraseña?</a>
            </div>
            <p className="text-center text-black mt-4"> ¿No tienes cuenta?{" "}
              <a href="/register" className="text-black font-semibold "> <em>Regístrate</em></a>
            </p>
          </div>
        </div>

        {/* Espaciador y barra inferior */}
        <div className="h-2" />
        <div
          className="
            absolute bottom-3 left-1/2 -translate-x-1/2
            w-[130px] h-1.5
            bg-black/70 rounded-full
          "
        />
      </div>
    </main>
  );
}

