import {
  isHoneypotFilled,
  parseContactForm,
  validateContact,
  type ContactFormValues,
} from "../contact-form";

function makeFormData(
  values: Partial<ContactFormValues> & { contact_extra?: string },
): FormData {
  const formData = new FormData();
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined) {
      formData.set(key, value);
    }
  });
  return formData;
}

describe("contact-form", () => {
  it("acepta datos correctos sin errores", () => {
    const values: ContactFormValues = {
      name: "Ana Pérez",
      email: "ana@example.com",
      message: "Hola, me gustaría hablar de un proyecto.",
    };

    expect(validateContact(values)).toEqual({});
  });

  it("marca como required los tres campos vacíos", () => {
    const values: ContactFormValues = { name: "", email: "", message: "" };

    expect(validateContact(values)).toEqual({
      name: "required",
      email: "required",
      message: "required",
    });
  });

  it("detecta email inválido, nombre de 101 caracteres y mensaje corto", () => {
    const values: ContactFormValues = {
      name: "a".repeat(101),
      email: "correo-invalido",
      message: "Corto",
    };

    expect(validateContact(values)).toEqual({
      name: "tooLong",
      email: "invalid",
      message: "tooShort",
    });
  });

  it("aplica trim y convierte saltos CRLF en LF", () => {
    const formData = makeFormData({
      name: "  Ana Pérez  ",
      email: "  ana@example.com ",
      message: "  Línea uno\r\nLínea dos  ",
    });

    expect(parseContactForm(formData)).toEqual({
      name: "Ana Pérez",
      email: "ana@example.com",
      message: "Línea uno\nLínea dos",
    });
  });

  it("detecta el campo trampa solo cuando viene relleno", () => {
    const emptyHoneypot = makeFormData({ contact_extra: "   " });
    const filledHoneypot = makeFormData({ contact_extra: "spam" });

    expect(isHoneypotFilled(emptyHoneypot)).toBe(false);
    expect(isHoneypotFilled(filledHoneypot)).toBe(true);
  });
});
