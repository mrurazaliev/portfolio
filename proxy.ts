// В Next.js 16 middleware.ts переименован в proxy.ts
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Всё, кроме api, служебных файлов Next и файлов с расширением (картинки, robots.txt, sitemap.xml)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
