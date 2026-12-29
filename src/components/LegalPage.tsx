import { LEGAL } from "@/lib/legal";
import Link from "next/link";

interface LegalPageProps {
  title: string;
  children: React.ReactNode;
}

export default function LegalPage({ title, children }: LegalPageProps) {
  return (
    <main className="legal-page">
      <Link href="/">← Volver al juego</Link>
      <h1>{title}</h1>
      <p className="text-sm opacity-70">
        Última actualización: {LEGAL.lastUpdated}
      </p>
      {children}
    </main>
  );
}
