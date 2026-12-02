// Корневой layout просто пропускает детей дальше:
// <html> и <body> рендерятся в app/[locale]/layout.tsx, чтобы lang={locale} был правильным.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
