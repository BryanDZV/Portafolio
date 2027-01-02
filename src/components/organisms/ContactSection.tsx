// src/components/organisms/ContactSection.tsx
import Link from "next/link";
import { Mail, MapPin, ArrowLeft } from "lucide-react";
import type { ContactSectionProps } from "@/types/Contact";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { LottieAnimation } from "@/components/atoms/LottieAnimation";
import { ContactForm } from "@/components/contact/ContactForm";
import { sendContactAction } from "@/app/[lang]/(public)/contacto/actions";
import contactAnimation from "@/assets/lotties/Contact.json";

function Availability({ text }: { text: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="relative flex h-3.5 w-3.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500" />
      </span>
      <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 tracking-wide uppercase">
        {text}
      </span>
    </div>
  );
}

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 rounded-md border border-transparent px-2 py-1 text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:border-primary/50 hover:bg-primary/15 hover:text-primary dark:hover:bg-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      {label}
    </Link>
  );
}

function EmailLink({ email }: { email: string }) {
  return (
    <a
      href={`mailto:${email}`}
      className="group inline-flex max-w-full items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-5 py-3 text-base font-medium text-primary transition-all duration-200 hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <Mail className="w-5 h-5 shrink-0" />
      <span className="break-all">{email}</span>
    </a>
  );
}

// QUE HACE: Muestra la información de contacto y, si está activado, el formulario en dos columnas.
// POR QUE SE ELIGIO: Un componente de servidor mantiene los textos en servidor y delega solo la interacción al formulario cliente.
// COMO FUNCIONA: Sin formulario centra los datos; con formulario oculta la Lottie en móvil y pasa la server action a ContactForm.
export default function ContactSection({
  data,
  homeHref,
  showForm,
}: ContactSectionProps) {
  if (!showForm) {
    return (
      <section
        id="contacto"
        className="mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-border bg-card/95 p-8 text-center shadow-sm backdrop-blur-xl md:p-12"
      >
        <LottieAnimation
          animationData={contactAnimation}
          className="w-48 h-48 mb-4"
        />
        <Availability text={data.availability} />

        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-foreground mb-6">
          {data.pageTitle}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10">
          {data.description}
        </p>

        <div className="mb-8 flex flex-col items-center gap-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            {data.emailHeading}
          </h2>
          <EmailLink email={data.email} />
        </div>

        <div className="mb-8 flex items-center gap-2 text-muted-foreground">
          <MapPin className="w-5 h-5 shrink-0 text-foreground/50" />
          <span className="font-medium">{data.location}</span>
        </div>

        <div className="mb-8 flex flex-col items-center gap-3">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            {data.socialHeading}
          </h2>
          <SocialLinks
            className="gap-4 justify-center"
            githubAriaLabel={data.socials.githubLabel}
            linkedinAriaLabel={data.socials.linkedinLabel}
            showDownloadCV={false}
            iconLinkClassName="inline-flex items-center justify-center p-3 rounded-full border border-border bg-background hover:bg-muted transition-colors"
          />
        </div>

        <BackLink href={homeHref} label={data.backLink} />
      </section>
    );
  }

  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl rounded-3xl border border-border bg-card/95 p-6 shadow-sm backdrop-blur-xl md:p-10 lg:p-12"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-start">
        <div className="min-w-0">
          <LottieAnimation
            animationData={contactAnimation}
            className="hidden lg:flex w-40 h-40 mb-4"
          />
          <Availability text={data.availability} />

          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-5">
            {data.pageTitle}
          </h1>

          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
            {data.description}
          </p>

          <div className="space-y-6 border-t border-border pt-8">
            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {data.emailHeading}
              </h2>
              <EmailLink email={data.email} />
            </div>

            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-5 h-5 shrink-0 text-foreground/50" />
              <span className="font-medium">{data.location}</span>
            </div>

            <div className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {data.socialHeading}
              </h2>
              <SocialLinks
                className="gap-4"
                githubAriaLabel={data.socials.githubLabel}
                linkedinAriaLabel={data.socials.linkedinLabel}
                showDownloadCV={false}
                iconLinkClassName="inline-flex items-center justify-center p-3 rounded-full border border-border bg-background hover:bg-muted transition-colors"
              />
            </div>

            <div className="hidden pt-2 lg:block">
              <BackLink href={homeHref} label={data.backLink} />
            </div>
          </div>
        </div>

        <div className="min-w-0 rounded-2xl border border-border bg-background/80 p-5 shadow-sm sm:p-6 md:p-8">
          <ContactForm
            texts={data.form}
            contactEmail={data.email}
            action={sendContactAction}
          />
        </div>

        <div className="lg:hidden">
          <BackLink href={homeHref} label={data.backLink} />
        </div>
      </div>
    </section>
  );
}
