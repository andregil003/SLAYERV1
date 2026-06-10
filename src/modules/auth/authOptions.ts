import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/shared/db/prisma";
import { AppConfig } from "@/config/app.config";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" }, // Requerido para usar Email/Password en NextAuth
  providers: [
    GoogleProvider({
      clientId: AppConfig.auth.googleClientId,
      clientSecret: AppConfig.auth.googleClientSecret,
    }),
    CredentialsProvider({
      name: "Correo Electrónico",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        
        const user = await prisma.user.findUnique({ 
          where: { email: credentials.email } 
        });
        
        if (!user || !user.password) return null; // Si no existe o se logueó con Google antes
        
        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) return null;
        
        return user;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.nivel = (user as any).nivel;
        token.xp = (user as any).xp;
        token.racha = (user as any).racha;
        token.aiPersonality = (user as any).aiPersonality;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token) {
        session.user.id = token.id as string;
        session.user.nivel = token.nivel as number;
        session.user.xp = token.xp as number;
        session.user.racha = token.racha as number;
        session.user.aiPersonality = token.aiPersonality as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login', 
    newUser: '/onboarding', 
  },
  secret: AppConfig.auth.nextAuthSecret,
};