import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalPage from "@/components/LegalPage";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de cookies - Rosalía o Biblia",
  description: "Qué cookies usa Rosalía o Biblia y cómo aceptarlas o rechazarlas.",
  alternates: { canonical: "/cookies" },
};

export default function Cookies() {
  return (
    <LegalPage title="Política de cookies">
      <h2>Qué son las cookies</h2>
      <p>
        Son pequeños archivos que una web guarda en tu dispositivo para recordar
        información. Aquí incluimos también el almacenamiento local del
        navegador, que sirve para lo mismo.
      </p>

      <h2>Cuáles usamos</h2>
      <h3>Necesaria</h3>
      <p>No necesita tu permiso, porque solo recuerda tu decisión.</p>
      <dl>
        <dt>cookie-consent</dt>
        <dd>
          Propia. Guarda si aceptaste o rechazaste las cookies y cuándo. Dura 12
          meses; después volvemos a preguntarte.
        </dd>
      </dl>

      <h3>De análisis</h3>
      <p>Solo se crean si pulsas «Aceptar».</p>
      <dl>
        <dt>_ga</dt>
        <dd>
          De Google Analytics. Distingue a un visitante de otro con un número
          aleatorio. Dura 12 meses desde tu última visita.
        </dd>
        <dt>_ga_ seguido de un código</dt>
        <dd>
          De Google Analytics. Mantiene el estado de tu sesión. Dura 12 meses
          desde tu última visita.
        </dd>
      </dl>
      <p>
        Google trata estos datos por encargo nuestro para darnos estadísticas.
        Tienes más información en{" "}
        <a href="https://policies.google.com/technologies/partner-sites?hl=es">
          cómo usa Google los datos
        </a>
        . No usamos cookies de publicidad.
      </p>

      <h2>Cómo aceptarlas, rechazarlas o cambiar de opinión</h2>
      <p>
        Puedes cambiar tu elección en cualquier momento desde aquí o desde el
        pie de cualquier página: <CookieSettingsButton />. Si las rechazas
        después de haberlas aceptado, borramos las de análisis y dejamos de
        enviar datos a Google. El juego funciona igual.
      </p>
      <p>
        También puedes borrar o bloquear las cookies desde los ajustes de tu
        navegador.
      </p>

      <h2>Más información</h2>
      <p>
        En la <Link href="/privacidad">política de privacidad</Link> explicamos
        quién es el responsable, las transferencias a Estados Unidos, cuánto se
        conservan los datos y cómo ejercer tus derechos.
      </p>
    </LegalPage>
  );
}
