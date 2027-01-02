// src/types/Contact.ts

export interface SocialLinks {
  githubLabel: string;
  linkedinLabel: string;
}

export interface ContactPageData {
  pageTitle: string;
  description: string;
  emailLabel: string;
  email: string;
  backLink: string;
  availability: string; // Ej: "Disponible para nuevas oportunidades"
  location: string; // Ej: "Madrid, España"
  socials: SocialLinks;
}

export interface ContactSectionProps {
  data: ContactPageData;
  homeHref: string;
}

export interface ContactFieldErrorTexts {
  required: string;
  invalid: string;
  tooShort: string;
  tooLong: string;
}

export interface ContactFormTexts {
  title: string;
  name: string;
  namePlaceholder: string;
  email: string;
  emailPlaceholder: string;
  message: string;
  messagePlaceholder: string;
  submit: string;
  sending: string;
  privacy: string;
  successTitle: string;
  successText: string;
  sendAnother: string;
  fieldErrors: {
    name: ContactFieldErrorTexts;
    email: ContactFieldErrorTexts;
    message: ContactFieldErrorTexts;
  };
  formErrors: {
    rateLimit: string;
    server: string;
  };
}
