# 🎓 Flashcards IA - Sistema de Estudio Inteligente

Aplicación completa de flashcards para estudiar de manera interactiva, con generación automática de preguntas y seguimiento de progreso. Incluye backend robusto, aplicación web responsive y aplicación móvil nativa.

---

## 📋 Tabla de Contenidos

- [Descripción](#-descripción)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura](#-arquitectura)
- [Características](#-características)
- [Requisitos Previos](#-requisitos-previos)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Ejecución del Proyecto](#-ejecución-del-proyecto)
- [Desarrollo](#-desarrollo)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Variables de Entorno](#-variables-de-entorno)
- [Endpoints de la API](#-endpoints-de-la-api)
- [Troubleshooting](#-troubleshooting)
- [Contribución](#-contribución)

---

## 🎯 Descripción

**Flashcards IA** es una plataforma completa de estudio que permite a los usuarios crear, gestionar y practicar con flashcards personalizadas. El sistema incluye:

- **Gestión de Usuarios**: Registro, login y perfiles personalizados
- **Creación de Quizzes**: Crea flashcards por materia con múltiples preguntas
- **Modo de Estudio**: Practica con tus flashcards y recibe retroalimentación inmediata
- **Seguimiento de Progreso**: Monitorea tu evolución y desempeño
- **Multi-plataforma**: Accede desde web o móvil (Android/iOS)
- **Búsqueda Avanzada**: Filtra y ordena tus quizzes fácilmente

---

## 🚀 Stack Tecnológico

### Backend
- **NestJS** 10.x - Framework Node.js progresivo
- **Prisma** 6.x - ORM moderno para TypeScript
- **PostgreSQL** 16.x - Base de datos relacional
- **JWT** - Autenticación y autorización
- **bcryptjs** - Encriptación de contraseñas
- **TypeScript** - Tipado estático

### Frontend Web
- **Next.js** 16.x - Framework React con App Router
- **React** 19.x - Librería UI
- **Tailwind CSS** 4.x - Framework CSS utility-first
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos modernos

### App Móvil
- **Ionic React** 8.x - Framework híbrido
- **Capacitor** 7.x - Runtime nativo
- **React Router** 5.x - Navegación
- **Vite** 5.x - Build tool ultrarrápido
- **TypeScript** - Tipado estático

### Infraestructura
- **Docker** & **Docker Compose** - Containerización
- **Node.js** 20.x LTS - Runtime
- **npm** - Gestor de paquetes

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────┐
│                  FRONTEND                        │
│  ┌──────────────┐         ┌──────────────┐     │
│  │   Web App    │         │  Mobile App  │     │
│  │  (Next.js)   │         │   (Ionic)    │     │
│  │  Port: 3001  │         │  Port: 5173  │     │
│  └──────┬───────┘         └──────┬───────┘     │
│         │                         │              │
│         └─────────┬───────────────┘              │
└───────────────────┼──────────────────────────────┘
                    │
                    ▼ HTTP REST API
┌───────────────────┴──────────────────────────────┐
│                  BACKEND                          │
│  ┌──────────────────────────────────────┐        │
│  │         NestJS + Prisma              │        │
│  │          Port: 3000                  │        │
│  │                                      │        │
│  │  ┌────────────┐  ┌────────────┐    │        │
│  │  │  Usuario   │  │   Quiz     │    │        │
│  │  │  Service   │  │  Service   │    │        │
│  │  └────────────┘  └────────────┘    │        │
│  │                                      │        │
│  │  ┌────────────┐  ┌────────────┐    │        │
│  │  │ Flashcard  │  │  Progreso  │    │        │
│  │  │  Service   │  │  Service   │    │        │
│  │  └────────────┘  └────────────┘    │        │
│  └──────────────┬───────────────────────┘       │
│                 │                                 │
│                 ▼                                 │
│  ┌──────────────────────────────────────┐        │
│  │         PostgreSQL 16                │        │
│  │          Port: 5433                  │        │
│  │     (Persistencia de datos)          │        │
│  └──────────────────────────────────────┘        │
└───────────────────────────────────────────────────┘
```

---

## ✨ Características

### 👤 Gestión de Usuarios
- ✅ Registro de nuevos usuarios
- ✅ Login con JWT
- ✅ Perfiles personalizados
- ✅ Protección de rutas

### 📚 Gestión de Quizzes
- ✅ Crear quizzes por materia
- ✅ Múltiples tipos (Quiz, Flashcard, Examen)
- ✅ Preguntas de opción múltiple
- ✅ Editar y eliminar quizzes
- ✅ Búsqueda y filtrado avanzado
- ✅ Ordenamiento por fecha/nombre

### 🎮 Modo de Estudio
- ✅ Interfaz interactiva tipo flashcard
- ✅ Retroalimentación inmediata
- ✅ Contador de tiempo
- ✅ Puntaje y estadísticas
- ✅ Navegación entre preguntas

### 📊 Seguimiento de Progreso
- ✅ Historial de intentos
- ✅ Puntajes por quiz
- ✅ Tiempo invertido
- ✅ Estadísticas de desempeño

### 🌐 Multi-plataforma
- ✅ Aplicación web responsive
- ✅ App móvil Android
- ✅ App móvil iOS
- ✅ Sincronización de datos

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado lo siguiente en tu equipo:

### 🖥️ Software Requerido

| Software | Versión Mínima | Propósito | Link de Descarga |
|----------|----------------|-----------|------------------|
| **Docker Desktop** | 4.25+ | Contenedores para backend y DB | [docker.com](https://www.docker.com/products/docker-desktop/) |
| **Node.js** | 20.x LTS | Runtime para desarrollo móvil | [nodejs.org](https://nodejs.org/) |
| **Git** | 2.40+ | Control de versiones | [git-scm.com](https://git-scm.com/) |

### 📱 Para Desarrollo Móvil (Opcional)

**Solo si vas a compilar para Android/iOS:**

| Software | Propósito | Link |
|----------|-----------|------|
| **Android Studio** | Emulador y compilación Android | [developer.android.com](https://developer.android.com/studio) |
| **Xcode** (solo Mac) | Compilación iOS | App Store |

### ✅ Verificar Instalación

Ejecuta estos comandos para verificar que todo esté instalado:

```bash
# Verificar Docker
docker --version
docker compose version

# Verificar Node.js
node --version
npm --version

# Verificar Git
git --version
```

**Salidas esperadas:**
```
Docker version 24.x.x
Docker Compose version v2.x.x
v20.x.x
10.x.x
git version 2.x.x
```

---

## 🛠️ Instalación y Configuración

### Paso 1: Clonar el Repositorio

```bash
# Clonar el proyecto
git clone https://github.com/TU_USUARIO/programacion_movil_proyecto.git

# Entrar al directorio
cd programacion_movil_proyecto
```

### Paso 2: Configurar Variables de Entorno

```bash
# Copiar el archivo de ejemplo
# Windows (CMD)
copy .env.example .env

# Windows (PowerShell)
Copy-Item .env.example .env

# Linux/Mac
cp .env.example .env
```

**Edita el archivo `.env` con tus valores:**

```env
# Base de datos
POSTGRES_USER=userflashcards
POSTGRES_PASSWORD=passwordflashcards
POSTGRES_DB=flashcards_db
DB_HOST_PORT=5433

# Backend
BACKEND_PORT=3000
JWT_SECRET=tu_secreto_muy_seguro_aqui_cambiar_en_produccion
CORS_ORIGIN=http://localhost:3001,http://localhost:5173
SEED_ON_START=true

# Frontend
FRONTEND_PORT=3001
```

> **⚠️ IMPORTANTE:** Cambia `JWT_SECRET` a un valor único y seguro en producción.

### Paso 3: Instalar Dependencias del Workspace

```bash
# En la raíz del proyecto
npm install
```

---

## 🚀 Ejecución del Proyecto

### Opción 1: Ejecución Completa con Docker (Recomendado)

**Levanta Backend + Web + Base de Datos en un solo comando:**

```bash
# Construir y levantar todos los servicios
npm run compose:build

# O simplemente
docker compose up -d --build
```

**Espera 30-60 segundos** mientras los contenedores arrancan.

**Verificar que todo está funcionando:**

```bash
# Ver logs
npm run compose:logs

# O
docker compose logs -f
```

**Acceder a los servicios:**

- **Backend API**: http://localhost:3000
- **Backend Health**: http://localhost:3000/health
- **Web App**: http://localhost:3001
- **Base de Datos**: localhost:5433

### Opción 2: Desarrollo con Hot Reload

**Si necesitas modificar código con recarga automática:**

#### Backend (modo desarrollo)
```bash
cd backend
npm install
npm run start:dev
```

#### Web (modo desarrollo)
```bash
cd web
npm install
npm run dev
```

#### Base de datos (Docker)
```bash
docker compose up db -d
```

---

## 📱 Ejecutar la App Móvil

La aplicación móvil se ejecuta **localmente** (no en Docker).

### Desarrollo en Navegador (Más Rápido)

```bash
# 1. Entrar a la carpeta mobile
cd flashcards-ionic

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env
# Windows (CMD)
echo VITE_API_URL=http://localhost:3000 > .env

# Windows (PowerShell)
"VITE_API_URL=http://localhost:3000" | Out-File -FilePath .env

# Linux/Mac
echo "VITE_API_URL=http://localhost:3000" > .env

# 4. Ejecutar en modo desarrollo
npm run dev
```

**Abre:** http://localhost:5173 en tu navegador

**Simular móvil:**
- Presiona **F12** (DevTools)
- Click en el ícono de móvil o **Ctrl+Shift+M**
- Selecciona un dispositivo (ej: iPhone 14)

### Emulador Android

```bash
cd flashcards-ionic

# 1. Instalar dependencias (si no lo hiciste)
npm install

# 2. Configurar .env para emulador
echo VITE_API_URL=http://10.0.2.2:3000 > .env

# 3. Construir la app
npm run build

# 4. Sincronizar con Capacitor
npx cap sync

# 5. Abrir Android Studio
npx cap open android
```

**En Android Studio:**
1. Espera que termine la sincronización de Gradle
2. Tools → Device Manager
3. Crea un emulador (ej: Pixel 5, API 33)
4. Inicia el emulador
5. Click en el botón **Run** (▶) verde

### Dispositivo Físico Android

```bash
# 1. Activa "Modo Desarrollador" en tu teléfono
#    - Ajustes → Acerca del teléfono
#    - Toca 7 veces en "Número de compilación"

# 2. Activa "Depuración USB"
#    - Ajustes → Opciones de desarrollador
#    - Habilita "Depuración USB"

# 3. Conecta el teléfono por USB

# 4. Configura tu IP local en .env
#    Obtén tu IP: ipconfig (Windows) o ifconfig (Mac/Linux)
echo VITE_API_URL=http://TU_IP_LOCAL:3000 > .env
#    Ejemplo: http://192.168.1.100:3000

# 5. Construir y ejecutar
npm run build
npx cap sync
npx cap run android
```

---

## 🔧 Desarrollo

### Comandos Útiles

#### Docker Compose
```bash
npm run compose:build      # Construir y levantar todo
npm run compose:up          # Levantar servicios
npm run compose:down        # Detener servicios
npm run compose:restart     # Reiniciar servicios
npm run compose:logs        # Ver logs en tiempo real
npm run compose:seed        # Ejecutar seed de la BD
```

#### Mobile
```bash
npm run mobile:dev          # Ejecutar en modo desarrollo
npm run mobile:build        # Construir para producción
npm run mobile:sync         # Sincronizar Capacitor
```

#### Manual
```bash
# Backend
cd backend
npm run start:dev           # Modo desarrollo
npm run build               # Construir
npm run start               # Modo producción

# Web
cd web
npm run dev                 # Modo desarrollo
npm run build               # Construir
npm run start               # Modo producción

# Mobile
cd flashcards-ionic
npm run dev                 # Modo desarrollo
npm run build               # Construir
npx cap sync                # Sincronizar
npx cap open android        # Abrir Android Studio
```

### Base de Datos

#### Migraciones

```bash
cd backend

# Crear migración
npx prisma migrate dev --name nombre_migracion

# Aplicar migraciones
npx prisma migrate deploy

# Resetear base de datos (¡CUIDADO! Borra todos los datos)
npx prisma migrate reset
```

#### Seed (Datos de prueba)

```bash
cd backend

# Ejecutar seed manualmente
npx prisma db seed

# O vía Docker
npm run compose:seed
```

**Usuario de prueba creado:**
- Email: `demo@example.com`
- Password: `demo123`

#### Prisma Studio (Explorador visual de BD)

```bash
cd backend
npx prisma studio
```

Abre: http://localhost:5555

---

## 📂 Estructura del Proyecto

```
programacion_movil_proyecto/
│
├── backend/                      # 🔷 Backend NestJS
│   ├── src/
│   │   ├── usuario/             # Módulo de usuarios
│   │   ├── quiz/                # Módulo de quizzes
│   │   ├── flashcards/          # Módulo de flashcards
│   │   └── progreso/            # Módulo de progreso
│   ├── prisma/
│   │   ├── schema.prisma        # Esquema de BD
│   │   └── seed.ts              # Datos iniciales
│   ├── Dockerfile
│   └── package.json
│
├── web/                          # 🌐 Frontend Web Next.js
│   ├── app/
│   │   ├── login/               # Página login
│   │   ├── register/            # Página registro
│   │   ├── dashboard/           # Dashboard principal
│   │   ├── agregar/             # Crear quiz
│   │   ├── quiz/                # Jugar quiz
│   │   └── perfil/              # Perfil usuario
│   ├── lib/
│   │   └── api.ts               # Cliente HTTP
│   ├── Dockerfile
│   └── package.json
│
├── flashcards-ionic/             # 📱 App Móvil Ionic
│   ├── src/
│   │   ├── pages/               # Páginas de la app
│   │   ├── components/          # Componentes reutilizables
│   │   ├── context/             # Context API (auth)
│   │   └── api/                 # Cliente API
│   ├── android/                 # Proyecto Android
│   ├── ios/                     # Proyecto iOS
│   ├── capacitor.config.ts      # Config Capacitor
│   └── package.json
│
├── docker-compose.yml            # Orquestación Docker
├── .env                          # Variables de entorno (local)
├── .env.example                  # Template de variables
├── .gitignore                    # Archivos ignorados por Git
├── package.json                  # Scripts del workspace
└── README.md                     # Este archivo
```

---

## 🔐 Variables de Entorno

### Archivo `.env` (Raíz del proyecto)

```env
# ==========================================
# BASE DE DATOS
# ==========================================
POSTGRES_USER=userflashcards
POSTGRES_PASSWORD=passwordflashcards
POSTGRES_DB=flashcards_db
DB_HOST_PORT=5433

# ==========================================
# BACKEND
# ==========================================
BACKEND_PORT=3000
JWT_SECRET=cambiar_esto_por_un_secreto_muy_seguro
CORS_ORIGIN=http://localhost:3001,http://localhost:5173
SEED_ON_START=true

# ==========================================
# FRONTEND WEB
# ==========================================
FRONTEND_PORT=3001
```

### Archivo `.env` (flashcards-ionic/)

```env
# Para desarrollo local
VITE_API_URL=http://localhost:3000

# Para emulador Android
VITE_API_URL=http://10.0.2.2:3000

# Para dispositivo físico (reemplaza con tu IP)
VITE_API_URL=http://192.168.1.XXX:3000
```

---

## 🔌 Endpoints de la API

### Base URL
```
http://localhost:3000
```

### 🏥 Health Check
```http
GET /health
```

### 👤 Usuarios

#### Registrar Usuario
```http
POST /usuario/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123"
}
```

#### Login
```http
POST /usuario/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

#### Obtener Perfil
```http
GET /usuario/:id/profile
Authorization: Bearer {token}
```

### 📚 Quizzes

#### Crear Quiz
```http
POST /quiz
Authorization: Bearer {token}
Content-Type: application/json

{
  "usuarioId": 1,
  "materia": "Matemáticas",
  "tipo": "Quiz",
  "cantidadPreguntas": 5,
  "tiempoPorPregunta": 30,
  "preguntas": [
    {
      "enunciado": "¿Cuánto es 2 + 2?",
      "opciones": {
        "A": "3",
        "B": "4",
        "C": "5",
        "D": "6"
      },
      "correcta": "B"
    }
  ]
}
```

#### Listar Quizzes del Usuario
```http
GET /quiz/by-user?usuarioId=1
Authorization: Bearer {token}
```

#### Buscar Quizzes
```http
GET /quiz/search?materia=Matemáticas&sort=fecha_desc
Authorization: Bearer {token}
```

#### Obtener Quiz por ID
```http
GET /quiz/:documentoId
Authorization: Bearer {token}
```

#### Actualizar Quiz
```http
PUT /quiz
Authorization: Bearer {token}
Content-Type: application/json

{
  "documentoId": "uuid-del-quiz",
  "materia": "Matemáticas Avanzadas",
  "preguntas": [...]
}
```

#### Eliminar Quiz
```http
DELETE /quiz/:documentoId
Authorization: Bearer {token}
```

### 🎴 Flashcards

#### Obtener Flashcards de un Quiz
```http
GET /flashcards?documentoId=uuid-del-quiz
Authorization: Bearer {token}
```

### 📊 Progreso

#### Registrar Progreso
```http
POST /progreso
Authorization: Bearer {token}
Content-Type: application/json

{
  "usuarioId": 1,
  "documentoId": "uuid-del-quiz",
  "puntaje": 85,
  "tiempoInvertido": 120
}
```

#### Obtener Progreso del Usuario
```http
GET /progreso/:usuarioId
Authorization: Bearer {token}
```

---

## 🐛 Troubleshooting

### Problema 1: Docker no inicia los contenedores

**Síntomas:**
```
Error response from daemon: driver failed programming external connectivity
```

**Solución:**
```bash
# Verificar puertos en uso
netstat -ano | findstr :3000
netstat -ano | findstr :3001
netstat -ano | findstr :5433

# Cambiar puertos en .env
BACKEND_PORT=3002
FRONTEND_PORT=3003
DB_HOST_PORT=5434

# Reiniciar
docker compose down
docker compose up -d --build
```

### Problema 2: Error de conexión a base de datos

**Síntomas:**
```
Error: P1001: Can't reach database server
```

**Solución:**
```bash
# Verificar que PostgreSQL está corriendo
docker compose ps

# Ver logs de la base de datos
docker compose logs db

# Reiniciar solo la base de datos
docker compose restart db

# Esperar 10-15 segundos y verificar backend
docker compose logs backend
```

### Problema 3: App móvil no se conecta al backend

**Síntomas:**
```
Network Error o CORS error
```

**Solución:**

**Opción A - Emulador Android:**
```bash
# Cambiar .env en flashcards-ionic/
VITE_API_URL=http://10.0.2.2:3000

# Reconstruir
npm run build
npx cap sync
```

**Opción B - Dispositivo físico:**
```bash
# Obtener tu IP local
ipconfig  # Windows
ifconfig  # Mac/Linux

# Cambiar .env
VITE_API_URL=http://TU_IP:3000
# Ejemplo: http://192.168.1.100:3000

# Agregar IP al CORS en .env principal
CORS_ORIGIN=http://localhost:3001,http://localhost:5173,http://TU_IP:5173

# Reiniciar backend
docker compose restart backend

# Reconstruir mobile
npm run build
npx cap sync
```

### Problema 4: "Cleartext traffic not permitted" en Android

**Síntomas:**
```
ERR_CLEARTEXT_NOT_PERMITTED
```

**Solución:**

Edita `flashcards-ionic/android/app/src/main/AndroidManifest.xml`:

```xml
<application
    android:usesCleartextTraffic="true"
    ...>
```

Reconstruye:
```bash
npx cap sync
```

### Problema 5: Gradle build failed

**Síntomas:**
```
FAILURE: Build failed with an exception
```

**Solución:**
```bash
cd flashcards-ionic/android

# Windows
gradlew clean
gradlew build

# Mac/Linux
./gradlew clean
./gradlew build

# En Android Studio
File → Invalidate Caches → Restart
```

### Problema 6: Puerto 5173 ocupado (Vite)

**Solución:**
```bash
# Vite asignará automáticamente otro puerto
npm run dev

# O especifica uno manualmente editando vite.config.ts
server: {
  port: 5174  # Cambiar aquí
}
```

### Problema 7: No puedo hacer login con usuario demo

**Solución:**
```bash
# Verificar que el seed se ejecutó
docker compose exec backend npx prisma db seed

# O recrear la base de datos
docker compose down -v
docker compose up -d --build
```

**Credenciales demo:**
- Email: `demo@example.com`
- Password: `demo123`

---

## 🤝 Contribución

### Flujo de Trabajo

1. **Fork** el repositorio
2. **Crea** una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. **Commit** tus cambios (`git commit -m 'feat: agregar nueva funcionalidad'`)
4. **Push** a la rama (`git push origin feature/nueva-funcionalidad`)
5. **Abre** un Pull Request

### Convención de Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: nueva característica
fix: corrección de bug
docs: cambios en documentación
style: formato, punto y coma, etc
refactor: refactorización de código
test: agregar tests
chore: actualizar dependencias, etc
```

### Ejecutar Tests (cuando existan)

```bash
# Backend
cd backend
npm run test

# Web
cd web
npm run test

# Mobile
cd flashcards-ionic
npm run test
```

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver archivo `LICENSE` para más detalles.

---

## 👥 Autores

- **Daniel Fontalvo** - Desarrollo Backend
- **Equipo de Desarrollo** - Frontend y Mobile

---

## 📞 Soporte

¿Tienes problemas o preguntas?

- 📧 Email: soporte@flashcards-ia.com
- 💬 Issues: [GitHub Issues](https://github.com/TU_USUARIO/programacion_movil_proyecto/issues)
- 📚 Documentación: [Wiki del Proyecto](https://github.com/TU_USUARIO/programacion_movil_proyecto/wiki)

---

## 🎓 Recursos Adicionales

- [Documentación NestJS](https://docs.nestjs.com/)
- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación Ionic](https://ionicframework.com/docs)
- [Documentación Prisma](https://www.prisma.io/docs)
- [Documentación Docker](https://docs.docker.com/)

---

<div align="center">

**⭐ Si este proyecto te fue útil, considera darle una estrella ⭐**

**Hecho con ❤️ por el equipo de Flashcards IA**

</div>

