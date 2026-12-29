// Datos del titular que aparecen en /aviso-legal, /privacidad y /cookies.
// OJO: todo lo que pongas aquí es público.

// OBLIGATORIO: nombre y apellidos, o razón social si es una empresa.
const OWNER_NAME = "Oscar Marti";
// OBLIGATORIO: correo donde atender las peticiones de privacidad.
const CONTACT_EMAIL = "contacto@unkedition.com";
// Solo si la web forma parte de una actividad económica (art. 10 LSSI).
// Vacíos no se muestran.
const TAX_ID = "";
const ADDRESS = "";

export const LEGAL = {
  brand: "UNK Edition",
  ownerName: OWNER_NAME || "[PENDIENTE: nombre del titular]",
  contactEmail: CONTACT_EMAIL || "[PENDIENTE: correo de contacto]",
  taxId: TAX_ID,
  address: ADDRESS,
  lastUpdated: "29 de diciembre de 2026",
};
