import { notFound } from "next/navigation";

// Любой неизвестный путь внутри /ru или /en → локализованная страница 404
export default function CatchAll() {
  notFound();
}
