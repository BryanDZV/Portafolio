import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import es from "@/app/dictionaries/es.json";
import type { ContactFormState } from "@/lib/contact/contact-form";
import { ContactForm } from "../ContactForm";

const texts = es.contact.form;
const contactEmail = es.contact.email;

type ContactAction = (
  previousState: ContactFormState,
  formData: FormData,
) => Promise<ContactFormState>;

const validValues = {
  name: "Ana Pérez",
  email: "ana@example.com",
  message: "Hola, me gustaría hablar de un proyecto.",
};

function createAction(state: ContactFormState) {
  return jest.fn<ReturnType<ContactAction>, Parameters<ContactAction>>(
    async () => state,
  );
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText(texts.name), validValues.name);
  await user.type(screen.getByLabelText(texts.email), validValues.email);
  await user.type(screen.getByLabelText(texts.message), validValues.message);
}

describe("ContactForm", () => {
  beforeAll(() => {
    Element.prototype.scrollIntoView = jest.fn();
  });

  it("envía los datos, muestra el éxito y permite enviar otro mensaje", async () => {
    const user = userEvent.setup();
    const action = createAction({ status: "success" });

    render(
      <ContactForm texts={texts} contactEmail={contactEmail} action={action} />,
    );

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: texts.submit }));

    expect(await screen.findByText(texts.successTitle)).toBeInTheDocument();
    expect(action).toHaveBeenCalledTimes(1);

    const formData = action.mock.calls[0][1];
    expect(formData.get("name")).toBe(validValues.name);
    expect(formData.get("email")).toBe(validValues.email);
    expect(formData.get("message")).toBe(validValues.message);

    await user.click(screen.getByRole("button", { name: texts.sendAnother }));

    expect(screen.getByLabelText(texts.name)).toHaveValue("");
    expect(screen.getByLabelText(texts.email)).toHaveValue("");
    expect(screen.getByLabelText(texts.message)).toHaveValue("");
  });

  it("muestra el error de email, le da el foco y conserva el nombre", async () => {
    const user = userEvent.setup();
    const action = createAction({
      status: "error",
      values: { ...validValues, email: "correo-invalido" },
      fieldErrors: { email: "invalid" },
    });

    render(
      <ContactForm texts={texts} contactEmail={contactEmail} action={action} />,
    );

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: texts.submit }));

    expect(
      await screen.findByText(texts.fieldErrors.email.invalid),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(texts.name)).toHaveValue(validValues.name);
    await waitFor(() => {
      expect(screen.getByLabelText(texts.email)).toHaveFocus();
    });
  });

  it("muestra un alert con enlace al email ante un error de servidor", async () => {
    const user = userEvent.setup();
    const action = createAction({
      status: "error",
      values: validValues,
      fieldErrors: {},
      formError: "server",
    });

    render(
      <ContactForm texts={texts} contactEmail={contactEmail} action={action} />,
    );

    await fillValidForm(user);
    await user.click(screen.getByRole("button", { name: texts.submit }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(texts.formErrors.server);

    const emailLink = within(alert).getByRole("link", {
      name: contactEmail,
    });
    expect(emailLink).toHaveAttribute("href", `mailto:${contactEmail}`);
  });
});
