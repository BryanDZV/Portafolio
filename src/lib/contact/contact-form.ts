export const CONTACT_FORM_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const;

export const CONTACT_HONEYPOT_FIELD = "contact_extra";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactField = "name" | "email" | "message";

export type ContactFieldErrorCode =
  "required" | "invalid" | "tooShort" | "tooLong";

export type ContactFieldErrors = Partial<
  Record<ContactField, ContactFieldErrorCode>
>;

export type ContactFormError = "rateLimit" | "server";

export type ContactFormValues = Record<ContactField, string>;

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      values: ContactFormValues;
      fieldErrors: ContactFieldErrors;
      formError?: ContactFormError;
    };

export const INITIAL_CONTACT_FORM_STATE: ContactFormState = { status: "idle" };

// QUE HACE: Normaliza un valor textual de FormData convirtiendo saltos CRLF y aplicando trim.
// POR QUE SE ELIGIO: Unificar la limpieza evita diferencias entre entornos y ruido por espacios o saltos de línea.
// COMO FUNCIONA: Si el valor no es texto devuelve cadena vacía; si lo es, reemplaza `\r\n` por `\n` y recorta extremos.
function readText(entry: FormDataEntryValue | null): string {
  if (typeof entry !== "string") {
    return "";
  }

  return entry.replace(/\r\n/g, "\n").trim();
}

// QUE HACE: Extrae los campos del formulario de contacto ya normalizados.
// POR QUE SE ELIGIO: Separar la lectura del FormData permite reutilizarla en la acción y en pruebas sin lógica duplicada.
// COMO FUNCIONA: Lee name, email y message desde FormData y aplica la normalización común a cada uno.
export function parseContactForm(formData: FormData): ContactFormValues {
  return {
    name: readText(formData.get("name")),
    email: readText(formData.get("email")),
    message: readText(formData.get("message")),
  };
}

// QUE HACE: Detecta si el campo trampa anti-bots viene relleno.
// POR QUE SE ELIGIO: Un honeypot silencioso bloquea envíos automatizados sin afectar a visitantes reales.
// COMO FUNCIONA: Lee el campo oculto `contact_extra` y devuelve true solo si contiene texto no vacío.
export function isHoneypotFilled(formData: FormData): boolean {
  const value = formData.get(CONTACT_HONEYPOT_FIELD);
  return typeof value === "string" && value.trim().length > 0;
}

// QUE HACE: Valida los campos de contacto y devuelve códigos de error por campo.
// POR QUE SE ELIGIO: Devolver códigos desacopla la validación de los textos traducidos del diccionario.
// COMO FUNCIONA: Comprueba obligatoriedad, límites de longitud y formato de email según CONTACT_FORM_LIMITS.
export function validateContact(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) {
    errors.name = "required";
  } else if (name.length > CONTACT_FORM_LIMITS.name.max) {
    errors.name = "tooLong";
  } else if (name.length < CONTACT_FORM_LIMITS.name.min) {
    errors.name = "tooShort";
  }

  if (!email) {
    errors.email = "required";
  } else if (email.length > CONTACT_FORM_LIMITS.email.max) {
    errors.email = "tooLong";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "invalid";
  }

  if (!message) {
    errors.message = "required";
  } else if (message.length > CONTACT_FORM_LIMITS.message.max) {
    errors.message = "tooLong";
  } else if (message.length < CONTACT_FORM_LIMITS.message.min) {
    errors.message = "tooShort";
  }

  return errors;
}
