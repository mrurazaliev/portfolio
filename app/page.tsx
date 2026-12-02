import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

// Обычно "/" перенаправляет proxy.ts, это запасной вариант
export default function RootPage() {
  redirect(`/${routing.defaultLocale}`);
}
