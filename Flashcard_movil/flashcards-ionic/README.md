# Flashcard IA – Ionic React App

Aplicación móvil reescrita en Ionic React (Tabs) que consume el backend NestJS existente.

## Scripts

- `npm install` – instala dependencias
- `npm run dev` – abre la app en Vite (http://localhost:5173)
- `npm run build` – compila para producción
- `npm run capacitor:sync` – sincroniza Capacitor (si agregas plataformas nativas)

## Configuración de API

Define el backend en `VITE_API_URL`.

- Desarrollo local (Docker en el mismo PC): crea `.env` en esta carpeta con:
  - `VITE_API_URL=http://localhost:3000`
- Dispositivo físico (LAN): `VITE_API_URL=http://<IP-PC>:3000`

## Estructura

- `src/api/client.ts` – cliente Axios con interceptor JWT
- `src/context/AuthContext.tsx` – contexto de autenticación (login/register/logout)
- `src/pages/*` – Login, Register, Dashboard, QuizForm, QuizPlay, Profile
- `src/components/HeaderBar.tsx` – encabezado morado con modal de cerrar sesión
- `src/theme/global.css` – colores y estilos institucionales

## Flujo

1. Login/Registro → guarda token y user en localStorage.
2. Tabs `/app/home`, `/app/create`, `/app/profile` (IonTabs + IonReactRouter).
3. Dashboard: búsqueda global (GET `/quiz/search`) + permisos (Jugar siempre; Editar/Eliminar solo dueño).
4. Crear/Editar Quiz: POST/PUT `/quiz`. Preguntas dinámicas.
5. Jugar: temporizador, opciones y POST `/progreso`.
6. Perfil: GET `/usuario/:id/profile` (datos personales y puntajes).

## Capacitor (opcional)

```bash
npm install
npx cap init flashcards-ionic com.flashcard.ia
npx cap add android
npm run build && npx cap sync
```

Luego abre `android/` o `ios/` en Android Studio / Xcode.
