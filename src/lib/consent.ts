"use client";

import { useSyncExternalStore } from "react";

// Consentimiento de cookies (art. 22.2 LSSI y RGPD).
// Solo hay una finalidad opcional, la analítica, así que basta con sí o no.

export type ConsentStatus = "granted" | "denied";

interface ConsentRecord {
  status: ConsentStatus;
  version: number;
  date: string;
}

const STORAGE_KEY = "cookie-consent";

// Súbelo si se añaden cookies, finalidades o terceros: se volverá a preguntar a todos.
const CONSENT_VERSION = 1;

// La AEPD recomienda no pasar de 24 meses. Si cambia, actualiza también /cookies.
export const CONSENT_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;

const listeners = new Set<() => void>();
let settingsOpen = false;
// Respaldo si el navegador bloquea localStorage: la elección dura hasta recargar.
let memoryRecord: ConsentRecord | null = null;

const notify = () => listeners.forEach((listener) => listener());

function readRecord(): ConsentRecord | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ConsentRecord) : memoryRecord;
  } catch {
    return memoryRecord;
  }
}

function getConsent(): ConsentStatus | null {
  const record = readRecord();
  if (record?.version !== CONSENT_VERSION) return null;

  const age = Date.now() - Date.parse(record.date);
  // Negado a propósito: una fecha inválida (NaN) también cuenta como caducada.
  if (!(age < CONSENT_MAX_AGE_SECONDS * 1000)) return null;

  return record.status === "granted" || record.status === "denied"
    ? record.status
    : null;
}

export function setConsent(status: ConsentStatus) {
  memoryRecord = {
    status,
    version: CONSENT_VERSION,
    date: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memoryRecord));
  } catch {
    // Sin localStorage seguimos con memoryRecord
  }
  settingsOpen = false;
  notify();
}

export function openCookieSettings() {
  settingsOpen = true;
  notify();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // "storage" avisa de los cambios hechos en otras pestañas
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

// "loading" en el servidor y durante la hidratación: aún no sabemos qué eligió.
export function useConsent(): ConsentStatus | null | "loading" {
  return useSyncExternalStore<ConsentStatus | null | "loading">(
    subscribe,
    getConsent,
    () => "loading"
  );
}

export function useCookieSettingsOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => settingsOpen,
    () => false
  );
}
