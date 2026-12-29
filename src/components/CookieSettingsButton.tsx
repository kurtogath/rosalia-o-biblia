"use client";

import { openCookieSettings } from "@/lib/consent";

export default function CookieSettingsButton() {
  // Sin Google Analytics no hay cookies que configurar
  if (!process.env.NEXT_PUBLIC_GA_ID) return null;

  return (
    <button
      type="button"
      onClick={openCookieSettings}
      className="cursor-pointer underline"
    >
      Configurar cookies
    </button>
  );
}
