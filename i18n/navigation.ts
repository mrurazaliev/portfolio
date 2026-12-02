import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Обёртки над Link / useRouter, которые сами подставляют язык в URL
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
