// Pass-through root layout. The real <html>/<body> live in [locale]/layout.tsx.
// This exists so the root not-found.tsx has a layout to render within.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
