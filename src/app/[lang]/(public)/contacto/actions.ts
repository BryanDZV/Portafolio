"use server";

import { headers } from "next/headers";
import {
  isHoneypotFilled,
  parseContactForm,
  validateContact,
  type ContactFormState,
  type ContactFormValues,
} from "@/lib/contact/contact-form";
import { assertRateLimit } from "@/lib/security/rate-limit";

function buildErrorState(
  values: ContactFormValues,
  formError?: "rateLimit" | "server",
): ContactFormState {
  return {
    status: "error",
    values,
    fieldErrors: {},
    ...(formError ? { formError } : {}),
  };
}

// QUE HACE: Procesa el envío del formulario de contacto desde el servidor.
// POR QUE SE ELIGIO: Una server action centraliza honeypot, validación, rate limit y envío al backend sin exponer lógica sensible.
// COMO FUNCIONA: Descarta bots, valida campos, limita por IP, hace POST al endpoint /contact y traduce la respuesta a estados.
export async function sendContactAction(
  previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  void previousState;

  if (isHoneypotFilled(formData)) {
    return { status: "success" };
  }

  const values = parseContactForm(formData);
  const fieldErrors = validateContact(values);

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", values, fieldErrors };
  }

  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  try {
    assertRateLimit("contact", ip);
  } catch {
    return buildErrorState(values, "rateLimit");
  }

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (response.ok) {
      return { status: "success" };
    }

    console.error("[contact] Backend responded with status:", response.status);

    if (response.status === 429) {
      return buildErrorState(values, "rateLimit");
    }

    return buildErrorState(values, "server");
  } catch (error) {
    console.error(
      "[contact] Request failed:",
      error instanceof Error ? error.name : "UnknownError",
    );
    return buildErrorState(values, "server");
  }
}
