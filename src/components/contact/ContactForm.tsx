"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingButton } from "@/components/ui/LoadingButton";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTACT_FORM_LIMITS,
  CONTACT_HONEYPOT_FIELD,
  INITIAL_CONTACT_FORM_STATE,
  type ContactFormState,
} from "@/lib/contact/contact-form";
import type { ContactFormTexts } from "@/types/Contact";

type ContactFormAction = (
  previousState: ContactFormState,
  formData: FormData,
) => Promise<ContactFormState>;

interface ContactFormProps {
  texts: ContactFormTexts;
  contactEmail: string;
  action: ContactFormAction;
}

interface ContactFormContentProps extends ContactFormProps {
  onSendAnother: () => void;
}

// QUE HACE: Envuelve el formulario y lo remonta con una key al pedir otro mensaje.
// POR QUE SE ELIGIO: Remontar el contenido reinicia el useActionState y deja los campos vacíos sin lógica extra.
// COMO FUNCIONA: Mantiene un contador de key; el botón sendAnother lo incrementa y React monta un formulario limpio.
export function ContactForm(props: ContactFormProps) {
  const [formKey, setFormKey] = useState(0);

  return (
    <ContactFormContent
      key={formKey}
      {...props}
      onSendAnother={() => setFormKey((key) => key + 1)}
    />
  );
}

// QUE HACE: Renderiza el formulario de contacto con validación, errores y estado de éxito.
// POR QUE SE ELIGIO: useActionState conecta la server action con los estados del servidor y conserva lo escrito.
// COMO FUNCIONA: Envía con el honeypot oculto, enfoca el primer error y sustituye el formulario por un mensaje al terminar.
function ContactFormContent({
  texts,
  contactEmail,
  action,
  onSendAnother,
}: ContactFormContentProps) {
  const [state, formAction] = useActionState(
    action,
    INITIAL_CONTACT_FORM_STATE,
  );
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const errorState = state.status === "error" ? state : null;
  const values = errorState?.values;

  useEffect(() => {
    if (state.status === "error") {
      if (state.fieldErrors.name) {
        nameRef.current?.focus();
      } else if (state.fieldErrors.email) {
        emailRef.current?.focus();
      } else if (state.fieldErrors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    if (state.status === "success") {
      const node = successRef.current;
      if (!node) {
        return;
      }
      node.focus({ preventScroll: true });
      node.scrollIntoView({ block: "center" });
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[500px] flex-col items-center justify-center gap-4 py-6 text-center outline-none"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
          <Check className="h-7 w-7" aria-hidden="true" />
        </span>
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-foreground">
            {texts.successTitle}
          </h2>
          <p className="text-sm text-muted-foreground">{texts.successText}</p>
        </div>
        <Button
          type="button"
          variant="outline"
          className="mt-2 h-11"
          onClick={onSendAnother}
        >
          {texts.sendAnother}
        </Button>
      </div>
    );
  }

  const nameError = errorState?.fieldErrors.name;
  const emailError = errorState?.fieldErrors.email;
  const messageError = errorState?.fieldErrors.message;

  return (
    <form action={formAction} noValidate className="relative space-y-5">
      <h2 className="text-xl font-semibold text-foreground">{texts.title}</h2>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-auto -left-[9999px] h-px w-px overflow-hidden"
      >
        <input
          id={CONTACT_HONEYPOT_FIELD}
          name={CONTACT_HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {errorState?.formError ? (
        <div
          role="alert"
          className="rounded-lg border border-red-300 bg-red-50 px-3 py-2.5 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400"
        >
          <span>{texts.formErrors[errorState.formError]} </span>
          <a
            href={`mailto:${contactEmail}`}
            className="font-semibold underline underline-offset-2 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            {contactEmail}
          </a>
        </div>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="contact-name">{texts.name}</Label>
        <Input
          ref={nameRef}
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={texts.namePlaceholder}
          maxLength={CONTACT_FORM_LIMITS.name.max}
          defaultValue={values?.name ?? ""}
          aria-invalid={Boolean(nameError)}
          aria-describedby={nameError ? "contact-name-error" : undefined}
          className="h-11 text-[16px] md:text-sm"
        />
        {nameError ? (
          <p
            id="contact-name-error"
            className="text-sm text-red-700 dark:text-red-400"
          >
            {texts.fieldErrors.name[nameError]}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-email">{texts.email}</Label>
        <Input
          ref={emailRef}
          id="contact-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder={texts.emailPlaceholder}
          maxLength={CONTACT_FORM_LIMITS.email.max}
          defaultValue={values?.email ?? ""}
          aria-invalid={Boolean(emailError)}
          aria-describedby={emailError ? "contact-email-error" : undefined}
          className="h-11 text-[16px] md:text-sm"
        />
        {emailError ? (
          <p
            id="contact-email-error"
            className="text-sm text-red-700 dark:text-red-400"
          >
            {texts.fieldErrors.email[emailError]}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contact-message">{texts.message}</Label>
        <Textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          placeholder={texts.messagePlaceholder}
          maxLength={CONTACT_FORM_LIMITS.message.max}
          defaultValue={values?.message ?? ""}
          aria-invalid={Boolean(messageError)}
          aria-describedby={messageError ? "contact-message-error" : undefined}
          className="min-h-36 p-3 text-[16px] md:text-sm"
        />
        {messageError ? (
          <p
            id="contact-message-error"
            className="text-sm text-red-700 dark:text-red-400"
          >
            {texts.fieldErrors.message[messageError]}
          </p>
        ) : null}
      </div>

      <div className="space-y-3">
        <LoadingButton
          type="submit"
          loadingText={texts.sending}
          className="h-11 w-full"
        >
          {texts.submit}
        </LoadingButton>
        <p className="text-xs text-muted-foreground">{texts.privacy}</p>
      </div>
    </form>
  );
}
