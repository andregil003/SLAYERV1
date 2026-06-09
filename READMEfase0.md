# SLAYER — Setup Guide

## Requisitos previos
- Node.js 18+
- PostgreSQL corriendo (local o en Railway/Supabase)
- Cuenta de Google Cloud (para OAuth y Gemini)

---

## 1. Instalar dependencias

```bash
npm install
```

---

## 2. Configurar variables de entorno

```bash
cp .env.example .env.local
```

Completar en `.env.local`:

### Base de datos
```
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/slayer_db"
```
Si usás pgAdmin, crear la base `slayer_db` primero.

### NextAuth secret (generarlo una vez)
```bash
openssl rand -base64 32
```
Pegar el resultado en `NEXTAUTH_SECRET`.

### Google OAuth2
1. Ir a https://console.cloud.google.com
2. Crear proyecto → APIs & Services → Credentials → Create OAuth Client ID
3. Tipo: Web Application
4. Authorized redirect URIs: `http://localhost:3000/api/auth/callback/google`
5. Copiar Client ID y Client Secret

### Gemini API
1. Ir a https://aistudio.google.com/app/apikey
2. Crear API key y copiarla en `GEMINI_API_KEY`

### VAPID keys (Web Push)
```bash
npx web-push generate-vapid-keys
```
Copiar las dos keys generadas.

---

## 3. Base de datos

```bash
# Generar el cliente de Prisma
npm run db:generate

# Crear las tablas en la DB
npm run db:push

# (Opcional) Ver la DB con una UI
npm run db:studio
```

---

## 4. Levantar en desarrollo

```bash
npm run dev
```

Abrir http://localhost:3000 — debería mostrar la pantalla SLAYER con "Fase 0 lista".

---

## Estructura del proyecto

```
src/
├── modules/          # Lógica de negocio (cada módulo = feature)
│   ├── gamification/ # XP, niveles, streaks
│   ├── squads/       # Grupos y progresión colectiva
│   ├── routines/     # Rutinas y tareas
│   ├── ai/           # Gemini y personalidades
│   ├── notifications/# Web Push
│   ├── globalStats/  # Global Stress Meter
│   ├── auth/         # NextAuth
│   └── calendar/     # Google Calendar
├── shared/           # Código que comparten los módulos
│   ├── constants/
│   ├── types/
│   ├── db/           # Instancia única de Prisma
│   └── utils/
├── config/
│   └── app.config.ts # Variables de entorno (una sola fuente)
└── app/              # Next.js App Router (UI y API Routes)
```

**Regla de oro:** los módulos no se importan entre sí. Todo pasa por `shared/` o las API Routes.
