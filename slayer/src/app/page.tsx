import { redirect } from "next/navigation";

// La raíz redirige al dashboard (o al onboarding si no está autenticado).
// La lógica de redirección se implementa en la Fase 2.
export default function Home() {
  redirect("/dashboard");
}
