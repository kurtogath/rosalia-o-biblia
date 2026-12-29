import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Aviso legal - Rosalía o Biblia",
  description: "Quién está detrás de Rosalía o Biblia y condiciones de uso.",
  alternates: { canonical: "/aviso-legal" },
  // Fuera de los buscadores: contiene el nombre del titular
  robots: { index: false, follow: true },
};

export default function AvisoLegal() {
  return (
    <LegalPage title="Aviso legal">
      <h2>Quién está detrás de esta web</h2>
      <ul>
        <li>Titular: {LEGAL.ownerName}</li>
        <li>Proyecto: {LEGAL.brand}</li>
        {LEGAL.taxId && <li>NIF: {LEGAL.taxId}</li>}
        {LEGAL.address && <li>Domicilio: {LEGAL.address}</li>}
        <li>Contacto: {LEGAL.contactEmail}</li>
      </ul>

      <h2>Qué es Rosalía o Biblia</h2>
      <p>
        Es un juego gratuito en el que hay que adivinar si una frase es de una
        canción de Rosalía o de la Biblia. No hace falta registrarse y no se
        vende nada.
      </p>

      <h2>Sin relación con la artista</h2>
      <p>
        Esta web es un proyecto independiente. No está afiliada, patrocinada ni
        aprobada por Rosalía, su discográfica ni sus representantes. Las letras,
        las imágenes y las marcas que aparecen pertenecen a sus respectivos
        titulares.
      </p>
      <p>
        Si eres titular de algún derecho y crees que un contenido no debería
        estar aquí, escribe a {LEGAL.contactEmail} para que lo revisemos.
      </p>

      <h2>Privacidad y cookies</h2>
      <p>
        Consulta la <Link href="/privacidad">política de privacidad</Link> y la{" "}
        <Link href="/cookies">política de cookies</Link>.
      </p>

      <h2>Ley aplicable</h2>
      <p>
        Esta web se rige por la ley española, sin perjuicio de los derechos que
        te reconozca la ley de tu país de residencia como consumidor.
      </p>
    </LegalPage>
  );
}
