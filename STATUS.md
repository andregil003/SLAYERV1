# ⚡ SLAYER — Project Tracking & Status

> **Estado Actual:** FASE 3 COMPLETADA 🟢 | Preparando Fase 4 🟡
> **Última actualización:** Junio 2026

Este documento sirve como registro de control para auditar el progreso del desarrollo, la estructura del proyecto y las decisiones arquitectónicas tomadas. Funciona como un **Journal de Desarrollo**, agregando el historial de lo que se implementó y cómo se verificó en cada fase, sin sobrescribir el pasado.

---

## 🏗️ ARQUITECTURA DEL PROYECTO (ESTADO ACTUAL)

El proyecto sigue una estricta **arquitectura modular por features**. Ningún módulo se comunica directamente con otro; todo pasa por la capa `shared/` o por las API routes de Next.js.

```text
SLAYER/
├── app/                      # Next.js App Router (UI, layouts y API Routes)
├── config/
│   └── app.config.ts         # Única fuente de verdad para variables de entorno
├── prisma/
│   └── schema.prisma         # Modelos de base de datos PostgreSQL
├── src/
│   ├── modules/              # Lógica de negocio aislada (cajas negras)
│   │   ├── ai/               # Integración Gemini y personalidades
│   │   ├── auth/             # NextAuth.js
│   │   ├── gamification/     # Motor de XP, niveles y rachas
│   │   ├── globalStats/      # Stress Meter global
│   │   ├── notifications/    # Web Push API
│   │   ├── routines/         # Manejo de tareas y rutinas por bloques
│   │   └── squads/           # Sistema de grupos y tokens de sincronía
│   └── shared/               # Capa compartida (types, constants, prisma client)
├── .env.local                # Credenciales y secrets (IGNORADO EN GIT)
├── next.config.mjs           # Configuración de Next + PWA
└── tailwind.config.ts        # Sistema de diseño y temas
📖 JOURNAL DE DESARROLLO Y VERIFICACIÓN
🟢 FASE 0 — Setup Inicial
Estado: COMPLETADO
Fecha: Junio 2026

Lo que se hizo:

Se inicializó el framework base con Next.js 14 y TypeScript.

Se configuró el sistema de estilos con Tailwind CSS.

Se instaló Prisma ORM y se preparó el archivo .env.local con las credenciales de PostgreSQL (DB local slayer_db), NextAuth, Google OAuth2, Gemini y llaves VAPID para Web Push.

Se creó el archivo de seguridad config/app.config.ts para centralizar el consumo de variables de entorno y evitar process.env dispersos.

Se levantó la estructura modular estricta creando los directorios src/modules/ y src/shared/.

Se habilitó el soporte PWA (Progressive Web App) inyectando y configurando el plugin next-pwa dentro de un nuevo archivo next.config.mjs.

Verificación:

Se auditó el árbol de dependencias mediante npm ls confirmando las versiones correctas de Next, Prisma, Tailwind y next-pwa.

Se comprobó mediante Test-Path en PowerShell la existencia física de las carpetas maestras y archivos de configuración críticos.

Se validó la conexión inicial de Prisma ejecutando npx prisma validate, retornando estado exitoso.

🟢 FASE 1 — Base de datos (Prisma Schema)
Estado: COMPLETADO
Fecha: Junio 2026

Lo que se hizo:

Se diseñó y escribió el archivo schema.prisma completo.

Se incluyeron los modelos obligatorios de Google OAuth2 requeridos por NextAuth (Account, Session) para preparar la Fase 2.

Se modeló el Core de SLAYER: Modelo User (con campos de XP, nivel, tokens y aiPersonality), AppConfig, Block, Routine, Task (implementando Enums para dificultad, prioridad y ventanas de tiempo para evitar errores de tipeo).

Se modeló el sistema de Gamificación: Achievement y Streak.

Se modeló el sistema relacional para Co-op: Squad, SquadMember y SquadStreak.

Se agregó el modelo GlobalStats usando fechas estandarizadas (db.Date) como llave primaria para el Stress Meter.

Se ejecutaron las migraciones y la generación de tipos.

Verificación:

La terminal confirmó la generación del cliente de TypeScript (npx prisma generate).

La sincronización con la base de datos PostgreSQL (slayer_db en localhost:5433) mediante el comando npx prisma db push se completó exitosamente en ~843ms sin errores de sintaxis ni conflictos de relaciones.

Se realizó una auditoría visual levantando la interfaz de Prisma Studio. Se verificó gráficamente la existencia íntegra de las 13 tablas planificadas en la base de datos relacional.

🟢 FASE 2 — Auth y Onboarding
Estado: COMPLETADO
Fecha: Junio 2026

Lo que se hizo:

Se instaló @next-auth/prisma-adapter.

Se creó la instancia global de Prisma en src/shared/db/prisma.ts para evitar saturación de conexiones en desarrollo.

Se extendieron los tipos de NextAuth en src/shared/types/next-auth.d.ts inyectando métricas de SLAYER (XP, nivel, racha, aiPersonality) en la sesión del usuario.

Se configuró el motor de autenticación authOptions.ts utilizando Google OAuth2 y enlazándolo a la base de datos con PrismaAdapter.

Se crearon las interfaces visuales (UI) para la ruta de Login (/login) y el flujo de configuración inicial de 3 pasos (/onboarding).

Se programó la API Route transaccional en /api/user/setup para recibir las preferencias del Onboarding y crear automáticamente los 3 bloques obligatorios de tiempo en la base de datos (asignando peso 1.5 al bloque principal elegido).

Verificación:

Se validó mediante PowerShell (Test-Path) la existencia e integridad estructural de las rutas dinámicas, archivos de UI y endpoints de Next.js (app/login/page.tsx, app/onboarding/page.tsx, app/api/user/setup/route.ts).

Se comprobó la existencia del endpoint core de autenticación ([...nextauth]/route.ts) sorteando correctamente el escape de caracteres en la terminal.

### 🟢 FASE 3 — Dashboard & Core UI
**Estado:** COMPLETADO
**Fecha:** Junio 2026

* **Lo que se hizo:**
  * Se configuró el `SessionProvider` de NextAuth creando el componente `src/modules/auth/AuthProvider.tsx` e inyectándolo globalmente en `app/layout.tsx`.
  * Se corrigió y reestructuró el Layout principal del dashboard (`app/dashboard/layout.tsx`) implementando el **Bottom Navigation con 5 tabs** (Inicio, Rutinas, Tasks Rápidas, Squads, Perfil), anclado en la parte inferior para diseño mobile-first (PWA).
  * Se desarrolló la UI del Dashboard central (`app/dashboard/page.tsx`), integrando los datos de la sesión (Nombre, Nivel, XP, Racha).
  * Se implementó el **anillo visual de progreso diario** en la cabecera mediante SVG dinámico.
  * Se construyó un endpoint GET (`app/api/blocks/route.ts`) protegido para recuperar los bloques horarios desde PostgreSQL.
  * Se integró la vista de **bloques del día con indicadores de estado** (Completado, Activo, Pendiente) y multiplicadores de XP.
* **Verificación:**
  * Se comprobó la disponibilidad de los componentes de Layout y Page del Dashboard mediante terminal.
  * Se auditó el código para cumplir estrictamente con los 3 requisitos visuales de la Guía Maestra para esta fase.