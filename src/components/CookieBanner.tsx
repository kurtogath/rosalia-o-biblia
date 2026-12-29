"use client";

import { setConsent, useConsent, useCookieSettingsOpen } from "@/lib/consent";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function CookieBanner() {
  const consent = useConsent();
  const settingsOpen = useCookieSettingsOpen();
  const bannerRef = useRef<HTMLElement>(null);

  // Al reabrirlo desde el pie, lleva el foco al aviso (teclado y lectores)
  useEffect(() => {
    if (settingsOpen) bannerRef.current?.focus();
  }, [settingsOpen]);

  if (consent === "loading" || (consent !== null && !settingsOpen)) return null;

  return (
    <section
      ref={bannerRef}
      tabIndex={-1}
      aria-labelledby="cookie-banner-title"
      className="cookie-banner"
    >
      <div>
        <h2 id="cookie-banner-title" className="font-bold mb-1">
          Cookies
        </h2>
        <p className="text-sm">
          En UNK Edition usamos cookies propias y de terceros para contar las
          visitas y saber cómo se juega. Si las rechazas, el juego funciona
          igual. <Link href="/cookies">Política de cookies</Link>
        </p>
        {consent !== null && (
          <p className="text-sm mt-2">
            Tu elección actual:{" "}
            <strong>{consent === "granted" ? "aceptadas" : "rechazadas"}</strong>
          </p>
        )}
      </div>

      {/* Los dos botones deben verse igual: lo exige la AEPD */}
      <div className="cookie-banner-actions">
        <button type="button" onClick={() => setConsent("denied")}>
          Rechazar
        </button>
        <button type="button" onClick={() => setConsent("granted")}>
          Aceptar
        </button>
      </div>
    </section>
  );
}
