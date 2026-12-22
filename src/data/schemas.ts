import { z } from 'zod';

const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
});

const menuLinkSchema = linkSchema.extend({
  children: z.array(linkSchema).optional(),
});

const ctaSchema = linkSchema.extend({
  hoverLabel: z.string().min(1).optional(),
});

export const siteSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  locale: z.string().min(2),
});

export const companySchema = z.object({
  fullName: z.string().min(1),
  name: z.string().min(1),
  /** Identyfikatory podatkowe i rejestrowe w stopce i na stronach prawnych. */
  nip: z.string().min(1),
  regon: z.string().min(1),
  branding: z.object({
    icon: z.string().min(1),
    font: z.string().min(1),
    tagline: z.string().min(1),
    logoImage: z.string().min(1),
    favicon: z.string().min(1),
    logoSuffix: z.string().min(1),
  }),
  tagline: z.string().min(1),
  email: z.email(),
  phone: z.string().min(1),
  address: z.string().min(1),
  zipCode: z.string().min(1),
  city: z.string().min(1),
  hours: z.string().min(1),
  socials: z.record(z.string(), z.url()),
});

export const seoSchema = z.object({
  defaultTitle: z.string().min(1),
  defaultDescription: z.string().min(1),
  defaultOgImage: z.string().min(1),
  index: z.boolean(),
  follow: z.boolean(),
  analytics: z.object({
    googleAnalyticsId: z.string(),
    googleTagManagerId: z.string(),
    clarityId: z.string(),
  }),
});

export const headerSchema = z.object({
  items: z.array(menuLinkSchema),
  cta: ctaSchema,
  /** Drugi przycisk w nagłówku, np. „Strefa klienta”. */
  secondaryCta: ctaSchema,
  phone: linkSchema,
  aria: z.object({
    menuOpen: z.string().min(1),
    menuClose: z.string().min(1),
    menuExpand: z.string().min(1),
    navMain: z.string().min(1),
    drawer: z.string().min(1),
    language: z.string().min(1),
  }),
});

export const footerSchema = z.object({
  about: z.string().min(1),
  contactTitle: z.string().min(1),
  copyrightText: z.string().min(1),
  attribution: z.object({
    label: z.string().min(1),
    href: z.url(),
    prefix: z.string().min(1),
    linkLabel: z.string().min(1),
  }),
  aria: z.object({
    quickNav: z.string().min(1),
    legalDocs: z.string().min(1),
  }),
  columns: z.array(
    z.object({
      title: z.string().min(1),
      links: z.array(linkSchema),
    }),
  ),
  legal: z.array(linkSchema),
  newsletter: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    placeholder: z.string().min(1),
    consent: z.string().min(1),
  }),
  promo: z.object({
    tagline: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    ctaLabel: z.string().min(1),
    ctaHref: z.string().min(1),
    imageSrc: z.string().min(1),
    imageAlt: z.string().min(1),
  }),
});

export const breadcrumbsSchema = z.object({
  homeLabel: z.string().min(1),
  ariaLabel: z.string().min(1),
});

export const paginationSchema = z.object({
  ariaLabel: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
});

export const formMessagesSchema = z.object({
  submitLabel: z.string().min(1),
  submittingLabel: z.string().min(1),
  loadingTitle: z.string().min(1),
  loadingMessage: z.string().min(1),
  successTitle: z.string().min(1),
  errorTitle: z.string().min(1),
  resetLabel: z.string().min(1),
  retryLabel: z.string().min(1),
  successMessage: z.string().min(1),
  errorMessage: z.string().min(1),
  networkError: z.string().min(1),
  privacyNote: z.string().min(1),
  privacyLinkLabel: z.string().min(1),
  privacyHref: z.string().min(1),
  heading: z.string().min(1),
  intro: z.string().min(1).optional(),
  rodoConsent: z.string().min(1),
  /** Adres, na który formularz wysyła dane metodą POST. Pusty adres włącza tryb demo bez wysyłki. */
  endpoint: z.string().optional(),
  demoMessage: z.string().min(1).optional(),
  serviceField: z
    .object({
      name: z.string().min(1),
      label: z.string().min(1),
      placeholder: z.string().min(1),
      otherOption: z.string().min(1),
    })
    .optional(),
  defaultFields: z.array(
    z.object({
      name: z.string().min(1),
      label: z.string().min(1),
      type: z.string().min(1),
      required: z.boolean(),
      placeholder: z.string().min(1),
      autoComplete: z.string().min(1).optional(),
      rows: z.number().int().positive().optional(),
      /** Opcje listy rozwijanej. Pole bez opcji zostaje polem tekstowym. */
      options: z.array(z.string().min(1)).optional(),
    }),
  ),
});

export const cookieConsentSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  acceptLabel: z.string().min(1),
  essentialLabel: z.string().min(1),
  settingsLabel: z.string().min(1),
  privacyHref: z.string().min(1),
});

export const legalSchema = z.object({
  updatedLabel: z.string().min(1),
  legalBackLabel: z.string().min(1),
  legalFaqTitle: z.string().min(1),
  legalFaqText: z.string().min(1),
  legalContactCta: z.string().min(1),
  legalContactHref: z.string().min(1),
});

export const lightboxSchema = z.object({
  closeLabel: z.string().min(1),
  alt: z.string().min(1),
  prevLabel: z.string().min(1),
  nextLabel: z.string().min(1),
  emptyLabel: z.string().min(1),
});

export const floatingBarSchema = z.object({
  ariaBackToTop: z.string().min(1),
  ariaCall: z.string().min(1),
  ariaEmail: z.string().min(1),
  backToTopLabel: z.string().min(1),
});

const imageSlotSchema = z.object({
  src: z.string().min(1).optional(),
  alt: z.string().min(1),
  placeholder: z.string().min(1),
});

export const heroSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  primaryCta: ctaSchema,
  secondaryCta: ctaSchema,
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  image: imageSlotSchema,
  imageNote: z.string().min(1),
  /** Trzy krótkie fakty pod CTA, np. cena od i przejęcie od innego biura. */
  facts: z.array(z.string().min(1)).length(3),
  /** Karty w stosie po prawej. `statusPending` wyróżnia dokument, który trzeba jeszcze złożyć. */
  documents: z
    .array(
      z.object({
        title: z.string().min(1),
        detail: z.string().min(1),
        status: z.string().min(1),
        statusPending: z.boolean(),
      }),
    )
    .length(3),
});

export const servicesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  link: linkSchema,
  items: z.array(
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      href: z.string().min(1),
      image: imageSlotSchema,
    }),
  ),
});

export const proofSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  image: imageSlotSchema,
  stats: z.array(z.object({ value: z.string().min(1), label: z.string().min(1) })).min(2),
});

export const processSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  steps: z.array(z.object({ title: z.string().min(1), description: z.string().min(1) })).min(2),
});

export const testimonialsSchema = z.object({
  title: z.string().min(1),
  rating: z.object({ score: z.string().min(1), label: z.string().min(1) }),
  items: z.array(
    z.object({
      quote: z.string().min(1),
      author: z.string().min(1),
      role: z.string().min(1),
      company: z.string().min(1),
      industry: z.string().min(1),
      /** Ocena jednej opinii, np. „5”. */
      score: z.string().min(1),
      /** Konkretny efekt liczbą, np. zamknięcie miesiąca w 3 dni zamiast 9. */
      result: z.string().min(1),
    }),
  ),
});

export const ctaSectionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  cta: ctaSchema,
});

const deadlineSchema = z.object({
  day: z.number().int().min(1).max(31),
  abbr: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
});

export const audiencesSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  tabs: z
    .array(
      z.object({
        label: z.string().min(1),
        situation: z.string().min(1),
        scope: z.array(z.string().min(1)).min(4).max(5),
        documents: z.string().min(1),
        link: linkSchema,
      }),
    )
    .length(4),
});

export const pricingSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  /** Odznaka wyróżnionego pakietu, np. „najczęściej wybierany”. */
  highlightBadge: z.string().min(1),
  /** Kolejność `plans` odpowiada kolumnom, a `features.values` idzie w tej samej kolejności. */
  plans: z
    .array(
      z.object({
        name: z.string().min(1),
        documents: z.string().min(1),
        price: z.string().min(1),
        priceNote: z.string().min(1),
        highlighted: z.boolean(),
        cta: linkSchema,
      }),
    )
    .length(4),
  features: z
    .array(
      z.object({
        label: z.string().min(1),
        values: z.array(z.string().min(1)).length(4),
      }),
    )
    .min(8),
  extras: z.array(z.object({ label: z.string().min(1), price: z.string().min(1) })).min(1),
  note: z.string().min(1),
  /** Kalkulator miesięcznej opłaty: liczby są osobno od tekstów cennika, żeby użytkownik szablonu zmienił stawki w jednym miejscu. */
  calculator: z
    .object({
      title: z.string().min(1),
      documents: z.object({ label: z.string().min(1), max: z.number().int().positive(), initial: z.number().int().nonnegative() }),
      employees: z.object({ label: z.string().min(1), max: z.number().int().positive() }),
      contracts: z.object({ label: z.string().min(1), max: z.number().int().positive() }),
      /** Limit dokumentów i cena netto każdego pakietu w kolejności kolumn; `limit: null` to pakiet wyceniany indywidualnie. */
      plans: z.array(z.object({ limit: z.number().int().positive().nullable(), price: z.number().positive() })).length(4),
      employeeRate: z.number().nonnegative(),
      contractRate: z.number().nonnegative(),
      planLabel: z.string().min(1),
      totalLabel: z.string().min(1),
      priceFormat: z.string().includes('{value}'),
      fromFormat: z.string().includes('{value}'),
      note: z.string().min(1),
    })
    .optional(),
});

export const taxCalendarSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  selectorLabel: z.string().min(1),
  counterLabel: z.string().min(1),
  counterUnit: z.string().min(1),
  statusDone: z.string().min(1),
  statusPending: z.string().min(1),
  forms: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        deadlines: z.array(deadlineSchema).min(3),
      }),
    )
    .length(3),
});

export const switchSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  steps: z
    .array(
      z.object({
        time: z.string().min(1),
        title: z.string().min(1),
        description: z.string().min(1),
      }),
    )
    .length(4),
});

export const teamSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  members: z
    .array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        /** Certyfikat albo wpis, np. „Certyfikat księgowy MF nr …”. */
        credential: z.string().min(1),
        experience: z.string().min(1),
        image: imageSlotSchema,
      }),
    )
    .length(4),
});

export const faqSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  items: z.array(z.object({ question: z.string().min(1), answer: z.string().min(1) })).length(7),
});

export const contactSectionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  details: z.object({
    address: z.string().min(1),
    phone: z.string().min(1),
    email: z.string().min(1),
    hours: z.string().min(1),
  }),
  /** Zgoda nad przyciskiem: tekst przed linkiem, link i tekst po nim. */
  consent: z.object({
    before: z.string().min(1),
    linkLabel: z.string().min(1),
    after: z.string().min(1),
    href: z.string().min(1),
  }),
});

export const pageSchema = z.object({
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
  /** Krótka nazwa strony w okruszkach i w etykiecie nad tytułem. */
  label: z.string().min(1),
  tagline: z.string().min(1),
  title: z.string().min(1),
  lead: z.string().min(1),
  heroImage: z.object({ alt: z.string().min(1), note: z.string().min(1).optional() }).optional(),
  /** Teksty karty kontaktu, używane tylko na stronie kontaktu. */
  contactCard: z
    .object({
      title: z.string().min(1),
      phone: z.string().min(1),
      email: z.string().min(1),
      hours: z.string().min(1),
      address: z.string().min(1),
    })
    .optional(),
  sections: z.array(
    z.object({
      heading: z.string().min(1),
      body: z.string().min(1),
    }),
  ),
  cta: ctaSchema.optional(),
});

const pageImageSchema = z.object({ src: z.string().min(1), alt: z.string().min(1) });

const titledBodySchema = z.object({ title: z.string().min(1), body: z.string().min(1) });

const questionSchema = z.object({ question: z.string().min(1), answer: z.string().min(1) });

/** Strona szczegółowa usługi: cena, fakty, zakres prac i pytania w polach zamiast płaskiej listy sekcji. */
export const serviceDetailSchema = pageSchema.extend({
  image: pageImageSchema,
  price: z.object({ amount: z.string().min(1), note: z.string().min(1) }),
  facts: z.array(z.string().min(1).max(40)).length(3),
  weDo: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(titledBodySchema).min(6).max(8),
  }),
  youProvide: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    items: z.array(titledBodySchema).min(5).max(6),
  }),
  faq: z.object({
    title: z.string().min(1),
    items: z.array(questionSchema).length(4),
  }),
});

export const servicesPageSchema = pageSchema.extend({
  items: z
    .array(
      titledBodySchema.extend({
        href: z.string().min(1),
        price: z.string().min(1),
        image: pageImageSchema,
      }),
    )
    .length(4),
});

export const workPageSchema = pageSchema.extend({
  stories: z
    .array(
      z.object({
        company: z.string().min(1),
        industry: z.string().min(1),
        since: z.string().min(1),
        problem: z.string().min(1),
        action: z.string().min(1),
        result: z.string().min(1),
        /** Krótka liczba wyniku, np. „3 dni”, i jej opis obok. */
        figure: z.string().min(1),
        figureLabel: z.string().min(1),
      }),
    )
    .length(4),
});

export const aboutPageSchema = pageSchema.extend({
  milestones: z.array(z.object({ year: z.string().min(1), text: z.string().min(1) })).length(4),
  values: z.array(titledBodySchema).length(3),
  office: titledBodySchema,
  insurance: titledBodySchema,
  team: titledBodySchema,
});
