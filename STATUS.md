# ⚡ SLAYER — Project Tracking & Status

> **Estado Actual:** FASE 0 COMPLETADA 🟢 | Preparando Fase 1 🟡
> **Última actualización:** Junio 2026

Este documento sirve como registro de control para auditar el progreso del desarrollo, la estructura del proyecto y las decisiones arquitectónicas tomadas.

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