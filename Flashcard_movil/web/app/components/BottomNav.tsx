"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const IconHome = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <path d="M3 10l9-7 9 7v9a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-5H9v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-9z" stroke={active ? "#7B2FFF" : "#B8B8B8"} strokeWidth="2"/>
  </svg>
);
const IconPlus = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="9" stroke={active ? "#7B2FFF" : "#B8B8B8"} strokeWidth="2"/>
    <path d="M8 12h8M12 8v8" stroke={active ? "#7B2FFF" : "#B8B8B8"} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const IconUser = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="8" r="4" stroke={active ? "#7B2FFF" : "#B8B8B8"} strokeWidth="2"/>
    <path d="M4 20c1.5-4 6-6 8-6s6.5 2 8 6" stroke={active ? "#7B2FFF" : "#B8B8B8"} strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

export default function BottomNav() {
  const path = usePathname() || "";
  const is = (p: string) => path.startsWith(p);
  const color = (ok: boolean) => (ok ? "text-[#7B2FFF]" : "text-[#666666]");

  return (
    <nav className="bg-white sticky bottom-0 rounded-t-[10px] shadow-[0_-6px_12px_rgba(0,0,0,0.06)]">
      <div className="flex justify-around py-3 text-[12px]">
        <Link href="/dashboard" className={`flex flex-col items-center ${color(is('/dashboard'))} transition-transform active:scale-95`}>
          <IconHome active={is('/dashboard')} />
          <span className="mt-1">Inicio</span>
        </Link>
        <Link href="/agregar/quiz" className={`flex flex-col items-center ${color(is('/agregar'))} transition-transform active:scale-95`}>
          <IconPlus active={is('/agregar')} />
          <span className="mt-1">Agregar</span>
        </Link>
        <Link href="/perfil" className={`flex flex-col items-center ${color(is('/perfil'))} transition-transform active:scale-95`}>
          <IconUser active={is('/perfil')} />
          <span className="mt-1">Perfil</span>
        </Link>
      </div>
    </nav>
  );
}
