import CookieSettingsButton from "@/components/CookieSettingsButton";
import LegalPage from "@/components/LegalPage";
import { LEGAL } from "@/lib/legal";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de privacidad - Rosalía o Biblia",
  description: "Qué datos trata Rosalía o Biblia, para qué y cuáles son tus derechos.",
  alternates: { canonical: "/privacidad" },
  // Fuera de los buscadores: contiene el nombre del titular
  robots: { index: false, follow: true },
};

export default function Privacidad() {
  return (
    <LegalPage title="Política de privacidad">
      <h2>Responsable</h2>
      <p>
        {LEGAL.ownerName} ({LEGAL.brand}). Contacto: {LEGAL.contactEmail}
      </p>

      <h2>Qué datos tratamos y para qué</h2>
      <h3>Al jugar</h3>
      <p>
        No pedimos registro, nombre ni correo. Cada respuesta se envía a nuestro
        servidor para decirte si has acertado. No la guardamos en nuestra base
        de datos.
      </p>

      <h3>Al conectarte a la web</h3>
      <p>
        Como en cualquier web, tu navegador envía datos técnicos: dirección IP,
        tipo de navegador, página solicitada y hora. Se usan para mostrarte la
        web y protegerla de ataques. La base legal es nuestro interés legítimo
        en que la web funcione y sea segura (art. 6.1.f del RGPD).
      </p>

      <h3>Estadísticas, solo si las aceptas</h3>
      <p>
        Si aceptas las cookies, usamos Google Analytics para saber cuánta gente
        juega y cómo. Recoge un identificador aleatorio, las páginas que
        visitas, el tipo de dispositivo y navegador, tu ubicación aproximada y
        lo que haces en el juego: número de frases, respuestas, puntuación,
        duración, errores y si pulsas los botones de compartir.
      </p>
      <p>
        No lo usamos para publicidad ni para crear perfiles. La base legal es tu
        consentimiento (art. 6.1.a del RGPD), que puedes retirar cuando quieras.{" "}
        <CookieSettingsButton />
      </p>

      <h3>Si nos escribes</h3>
      <p>
        Usamos tu correo y lo que nos cuentes solo para responderte. La base
        legal es nuestro interés legítimo en atender tu mensaje o, si ejerces
        tus derechos, el cumplimiento de una obligación legal.
      </p>

      <h2>Quién recibe los datos</h2>
      <ul>
        <li>Nuestro proveedor de alojamiento, que mantiene el servidor.</li>
        <li>Cloudflare, Inc., que distribuye y protege la web.</li>
        <li>
          Google Ireland Limited, por Google Analytics y solo si aceptas las
          cookies.
        </li>
      </ul>
      <p>
        No vendemos tus datos. Si pulsas «Compartir en Twitter», se abre X con
        un texto ya escrito y se aplica su propia política de privacidad. La
        imagen de tu resultado se crea en tu dispositivo y no pasa por nuestro
        servidor.
      </p>

      <h2>Transferencias a Estados Unidos</h2>
      <p>
        Google y Cloudflare pueden tratar datos en Estados Unidos. Ambas
        empresas están adheridas al Marco de Privacidad de Datos UE-EE. UU., que
        la Comisión Europea considera adecuado (art. 45 del RGPD). Puedes
        consultar la{" "}
        <a href="https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj">
          decisión de adecuación
        </a>{" "}
        y la{" "}
        <a href="https://www.dataprivacyframework.gov/list">
          lista de empresas adheridas
        </a>
        .
      </p>

      <h2>Cuánto tiempo se conservan</h2>
      <ul>
        <li>
          Google Analytics: los datos asociados a tu identificador se borran
          como máximo a los 14 meses. Después solo quedan estadísticas
          agregadas.
        </li>
        <li>
          Datos técnicos de conexión: el tiempo necesario para mantener la web
          segura y resolver incidencias.
        </li>
        <li>
          Correos: hasta resolver tu consulta y, después, mientras pueda haber
          responsabilidades legales.
        </li>
      </ul>

      <h2>Tus derechos</h2>
      <p>
        Puedes pedir acceder a tus datos, corregirlos, borrarlos, limitar su
        uso, oponerte a él o llevártelos a otro servicio. Escribe a{" "}
        {LEGAL.contactEmail}. Retirar tu consentimiento no afecta a lo que se
        hizo antes de retirarlo.
      </p>
      <p>
        Si crees que no hemos tratado bien tus datos, puedes reclamar ante la{" "}
        <a href="https://www.aepd.es">Agencia Española de Protección de Datos</a>
        .
      </p>

      <h2>Menores</h2>
      <p>
        Si tienes menos de 14 años, pide a tu padre, madre o tutor que decida
        por ti si acepta las cookies.
      </p>

      <p>
        Más detalles en la <Link href="/cookies">política de cookies</Link>.
      </p>
    </LegalPage>
  );
}
