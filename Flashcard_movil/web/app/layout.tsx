// src/app/layout.tsx
import "./globals.css";

export const metadata = {
  title: "Flashcards",
  description: "Aprende con tarjetas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="font-sans bg-white">{children}</body>
</html>
);
}