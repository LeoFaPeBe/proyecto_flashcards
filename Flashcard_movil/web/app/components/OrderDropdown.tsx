"use client";
import { useEffect, useRef, useState } from "react";

type Props = {
  value: 'desc' | 'asc';
  onChange: (v: 'desc'|'asc') => void;
};

export default function OrderDropdown({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const label = value === 'desc' ? 'Más recientes' : 'Más antiguos';

  return (
    <div ref={ref} className="relative min-w-[160px] flex-1 sm:flex-none">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[15px] text-zinc-800 flex items-center justify-between outline-none focus:ring-2 focus:ring-[#7B2FFF]"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{label}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" stroke="#7B2FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 mt-1 rounded-xl border border-gray-300 bg-white shadow-sm overflow-hidden z-10"
        >
          {[
            { v: 'desc' as const, t: 'Más recientes' },
            { v: 'asc' as const, t: 'Más antiguos' },
          ].map((opt) => (
            <li key={opt.v}>
              <button
                type="button"
                onClick={() => { onChange(opt.v); setOpen(false); }}
                className={`w-full text-left px-4 py-3 text-[15px] ${
                  value === opt.v ? 'bg-[#EEE6FF] text-zinc-800' : 'bg-white text-zinc-800'
                }`}
                role="option"
                aria-selected={value === opt.v}
              >
                {opt.t}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

