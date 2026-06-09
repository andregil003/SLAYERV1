/**
 * SLAYER — App Config
 * Única fuente de verdad para todas las variables de entorno.
 * NUNCA usar process.env.ALGO directamente en el código — siempre importar desde acá.
 */
export const AppConfig = {
  db: {
    url: process.env.DATABASE_URL!,
  },
  auth: {
    nextAuthUrl: process.env.NEXTAUTH_URL!,
    nextAuthSecret: process.env.NEXTAUTH_SECRET!,
    googleClientId: process.env.GOOGLE_CLIENT_ID!,
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  },
  ai: {
    geminiApiKey: process.env.GEMINI_API_KEY!,
  },
  push: {
    vapidPublicKey: process.env.VAPID_PUBLIC_KEY!,
    vapidPrivateKey: process.env.VAPID_PRIVATE_KEY!,
  },
  app: {
    isDev: process.env.NODE_ENV === "development",
    isProd: process.env.NODE_ENV === "production",
    url: process.env.NEXTAUTH_URL ?? "http://localhost:3000",
  },
} as const;
