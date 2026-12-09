"use server";

import { cookies, headers } from "next/headers";

export type LeadState = { ok: boolean; message: string } | null;

const CONTACT = "0-1"; // objectTypeId de Contactos en HubSpot

/**
 * Envía el lead al formulario de HubSpot mediante la Forms Submissions API v3
 * (no requiere token: es el mismo endpoint público que usa el embed).
 * Configuración en .env.local:
 *   HUBSPOT_PORTAL_ID, HUBSPOT_FORM_ID  → obligatorios
 *   HUBSPOT_MODEL_FIELD                 → nombre interno de la propiedad "Modelo de interés";
 *                                          si no se define, el modelo se agrega al mensaje.
 */
export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();

  const firstname = get("firstname");
  const lastname = get("lastname");
  const email = get("email");
  const model = get("model");
  const comments = get("comments");
  const phoneRaw = get("phone");
  const phone = /\d{6,}/.test(phoneRaw.replace(/\D/g, "")) ? phoneRaw : "";

  if (!firstname || !lastname || !email || !model) {
    return { ok: false, message: "Por favor completa todos los campos obligatorios." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Ingresa un correo electrónico válido." };
  }

  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formId = process.env.HUBSPOT_FORM_ID;
  if (!portalId || !formId) {
    console.error("[lead] Faltan HUBSPOT_PORTAL_ID / HUBSPOT_FORM_ID en el entorno.");
    return { ok: false, message: "No pudimos enviar tu información. Intenta de nuevo más tarde." };
  }

  const modelField = process.env.HUBSPOT_MODEL_FIELD;
  const message = modelField ? comments : [`Modelo de interés: ${model}`, comments].filter(Boolean).join("\n");

  const fields = [
    { objectTypeId: CONTACT, name: "firstname", value: firstname },
    { objectTypeId: CONTACT, name: "lastname", value: lastname },
    { objectTypeId: CONTACT, name: "email", value: email },
    ...(phone ? [{ objectTypeId: CONTACT, name: "phone", value: phone }] : []),
    ...(modelField ? [{ objectTypeId: CONTACT, name: modelField, value: model }] : []),
    ...(message ? [{ objectTypeId: CONTACT, name: "message", value: message }] : []),
  ];

  const hutk = (await cookies()).get("hubspotutk")?.value;
  const h = await headers();
  const pageUri = h.get("referer") ?? undefined;

  try {
    const res = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fields,
          context: { pageUri, pageName: "NIZA", ...(hutk ? { hutk } : {}) },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );

    if (!res.ok) {
      console.error("[lead] HubSpot respondió", res.status, await res.text());
      return { ok: false, message: "No pudimos enviar tu información. Intenta de nuevo más tarde." };
    }
  } catch (err) {
    console.error("[lead] Error de red con HubSpot", err);
    return { ok: false, message: "No pudimos enviar tu información. Intenta de nuevo más tarde." };
  }

  return { ok: true, message: "¡Gracias! Un asesor se pondrá en contacto contigo muy pronto." };
}
