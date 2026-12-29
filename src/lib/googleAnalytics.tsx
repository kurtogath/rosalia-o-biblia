"use client";

import { CONSENT_MAX_AGE_SECONDS, useConsent } from "@/lib/consent";
import Script from "next/script";
import { useEffect } from "react";

interface GoogleAnalyticsProps {
  gaId: string;
}

// Borra _ga y _ga_<id>. Se prueba cada dominio superior porque antes se
// guardaban en .unkedition.com y una cookie solo se borra desde su dominio.
function deleteAnalyticsCookies() {
  const names = document.cookie
    .split("; ")
    .map((cookie) => cookie.split("=")[0])
    .filter((name) => name === "_ga" || name.startsWith("_ga_"));
  const labels = window.location.hostname.split(".");

  for (const name of names) {
    document.cookie = `${name}=; path=/; max-age=0`;
    for (let i = 0; i < labels.length; i++) {
      const domain = labels.slice(i).join(".");
      document.cookie = `${name}=; path=/; domain=${domain}; max-age=0`;
    }
  }
}

// No se carga nada de Google hasta que la persona acepta las cookies.
export default function GoogleAnalytics({ gaId }: GoogleAnalyticsProps) {
  const consent = useConsent();

  useEffect(() => {
    if (consent === "loading") return;

    // Interruptor oficial de Google: con true, gtag no envía datos ni crea
    // cookies. Hace falta al retirar el permiso, porque el script ya cargado
    // sigue en memoria hasta que se recarga la página.
    const flags = window as unknown as Record<string, boolean>;
    flags[`ga-disable-${gaId}`] = consent !== "granted";

    if (consent !== "granted") deleteAnalyticsCookies();
  }, [consent, gaId]);

  if (consent !== "granted") return null;

  return (
    <>
      <Script
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('consent', 'default', {
            analytics_storage: 'granted',
            ad_storage: 'denied',
            ad_user_data: 'denied',
            ad_personalization: 'denied',
          });
          gtag('js', new Date());
          gtag('config', '${gaId}', {
            allow_google_signals: false,
            cookie_domain: 'none',
            cookie_expires: ${CONSENT_MAX_AGE_SECONDS},
          });
        `}
      </Script>
    </>
  );
}
